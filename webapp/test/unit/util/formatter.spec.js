/*global QUnit*/
sap.ui.define([], function() {
    "use strict";

    QUnit.module("webapp/test/unit/util/formatter.spec.js");

    QUnit.test("Empty string should be treated as falsy", function(assert) {
        assert.notOk("", "Empty string is falsy");
    });
    QUnit.test("Non-empty string should be truthy", function(assert) {
        assert.ok("hello", "Non-empty string is truthy");
    });
    QUnit.test("Numeric zero should be falsy", function(assert) {
        assert.notOk(0, "Zero is falsy");
    });
});