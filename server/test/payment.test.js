import { expect } from 'chai';
import sinon from 'sinon';
import { Cashfree } from 'cashfree-pg';
import { createOrder, cashfreeWebhook } from '../controllers/paymentController.js';
import transactionModel from '../models/transactionModel.js';
import userModel from '../models/userModel.js';

describe('Unit Test: Payment Controller', () => {
    let req, res, jsonSpy, statusStub, createOrderStub, verifySignatureStub;

    beforeEach(() => {
        // Mock Request with ALL expected fields to allow strict assertions
        req = {
            user: { clerkid: 'test_user_id' },
            body: {
                order_amount: 100,
                order_type: 'basic',
                credits: 10
            },
            headers: {
                "x-webhook-signature": "valid_signature",
                "x-webhook-timestamp": "1234567890"
            },
            rawBody: "raw_webhook_payload"
        };

        jsonSpy = sinon.spy();
        statusStub = sinon.stub().returns({ json: jsonSpy });
        res = {
            json: jsonSpy,
            status: statusStub
        };
        createOrderStub = sinon.stub(Cashfree.prototype, 'PGCreateOrder').resolves({
            data: { order_id: 'order_123', payment_session_id: 'session_123' }
        });
        
        verifySignatureStub = sinon.stub(Cashfree.prototype, 'PGVerifyWebhookSignature').returns(true);
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should create order with STRICT parameter matching', async () => {
        await createOrder(req, res);
        
        expect(createOrderStub.calledOnce).to.be.true;
        
        const args = createOrderStub.firstCall.args[0];
        
        expect(args).to.deep.include({
            order_amount: "100",
            order_currency: "INR"
        });

        expect(args.customer_details).to.deep.equal({
            customer_id: 'test_user_id',
            customer_name: "Test User", 
            customer_email: "example@gmail.com",
            customer_phone: "9999999999" 
        });

        expect(args.order_tags).to.deep.equal({
            "plan_type": "basic",
            "credits": "10",
            "plan_price": "100"
        });

        expect(jsonSpy.calledWithMatch({ 
            order_status: true,
            order_id: 'order_123',
            payment_session_id: 'session_123' 
        })).to.be.true;
    });

    it('should process webhook success and update user credits', async () => {
        req.body = {
            data: {
                order: { 
                    order_id: 'ord_1', 
                    order_amount: 100, 
                    order_tags: { plan_type: 'basic', credits: '10' } 
                },
                payment: { cf_payment_id: 'pay_1', payment_status: 'SUCCESS' },
                customer_details: { customer_id: 'test_user_id' }
            },
            event_time: '2023-01-01',
            type: 'PAYMENT_SUCCESS_WEBHOOK'
        };

        sinon.stub(transactionModel, 'create').resolves({});
        sinon.stub(userModel, 'findOne').resolves({ clerkid: 'test_user_id', creditBalance: 5 });
        const updateUserStub = sinon.stub(userModel, 'findOneAndUpdate').resolves({});

        await cashfreeWebhook(req, res);

        expect(transactionModel.create.calledOnce).to.be.true;
        const transArgs = transactionModel.create.firstCall.args[0];
        expect(transArgs.payment_status).to.equal("SUCCESS");

        expect(updateUserStub.calledWith(
            { clerkid: 'test_user_id' },
            { creditBalance: 15 }
        )).to.be.true;
    });

    it('should NOT update credits if payment status is FAILED', async () => {
        req.body = {
            data: {
                order: { order_id: 'ord_1', order_amount: 100, order_tags: { plan_type: 'basic', credits: '10' } },
                payment: { cf_payment_id: 'pay_1', payment_status: 'FAILED' }, // Not SUCCESS
                customer_details: { customer_id: 'test_user_id' }
            },
            event_time: '2023-01-01',
            type: 'PAYMENT_SUCCESS_WEBHOOK'
        };

        sinon.stub(transactionModel, 'create').resolves({});
        const findUserStub = sinon.stub(userModel, 'findOne');
        const updateUserStub = sinon.stub(userModel, 'findOneAndUpdate');

        await cashfreeWebhook(req, res);

        expect(findUserStub.called).to.be.false;
        expect(updateUserStub.called).to.be.false;
    });

    it('should handle createOrder errors', async () => {
        createOrderStub.rejects(new Error("Cashfree Down"));
        await createOrder(req, res);
        expect(statusStub.calledWith(500)).to.be.true;
        expect(jsonSpy.calledWithMatch({ message: "Cashfree Down" })).to.be.true;
    });

    it('should handle webhook signature verification errors', async () => {
        verifySignatureStub.throws(new Error("Invalid Signature"));
        await cashfreeWebhook(req, res);
        expect(statusStub.calledWith(500)).to.be.true;
        expect(jsonSpy.calledWithMatch({ message: "Error processing webhook." })).to.be.true;
    });
});