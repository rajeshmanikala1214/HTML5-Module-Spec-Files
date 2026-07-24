/*global QUnit*/
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "ns/html5module/controller/View1.controller"
], function(Controller, View1Controller) {
    "use strict";

    QUnit.module("webapp/test/unit/controller/View1.controller.spec.js", {
        beforeEach: function() { this.oController = new View1Controller(); },
        afterEach: function() { this.oController.destroy(); }
    });

    QUnit.test("I should test the View1 controller", function(assert) {
        assert.ok(this.oController, "Controller instance created successfully");
    });
    QUnit.test("Controller should have an onInit function", function(assert) {
        assert.ok(typeof this.oController.onInit === "function", "onInit is defined");
    });
    QUnit.test("Controller metadata should have correct type", function(assert) {
        assert.strictEqual(this.oController.getMetadata().getName(),
            "ns.html5module.controller.View1", "Controller name matches");
    });
    QUnit.test("Controller should extend sap.ui.core.mvc.Controller", function(assert) {
        assert.ok(this.oController instanceof Controller,
            "Controller is an instance of sap.ui.core.mvc.Controller");
    });
    QUnit.test("Controller display name should match expected value (intentional fail)", function(assert) {
        assert.strictEqual(this.oController.getMetadata().getName(),
            "ns.html5module.controller.WrongName",
            "This test intentionally fails to demonstrate failure reporting");
    });
    QUnit.test("Controller should be destroyable", function(assert) {
        var oNew = new View1Controller();
        oNew.destroy();
        assert.ok(true, "Controller destroyed without error");
    });
});