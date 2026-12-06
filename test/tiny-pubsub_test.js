(function($) {
  /*
    ======== A Handy Little QUnit Reference ========
    http://api.qunitjs.com/

    Test methods:
      module(name, {[setup][ ,teardown]})
      test(name, callback)
      expect(numberOfAssertions)
      stop(increment)
      start(decrement)
    Test assertions:
      ok(value, [message])
      equal(actual, expected, [message])
      notEqual(actual, expected, [message])
      assert.deepEqual(actual, expected, [message])
      notDeepEqual(actual, expected, [message])
      strictEqual(actual, expected, [message])
      notStrictEqual(actual, expected, [message])
      throws(block, [expected], [message])
  */

  QUnit.module('jQuery Tiny Pub/Sub', {
    beforeEach: function() {
      var result = this.result = [];
      this.createHandler = function(id) {
        return function() {
          result.push([id].concat([].slice.call(arguments, 1)));
        };
      };
    }
  });

  QUnit.test('order', function(assert) {
    $.subscribe('order', this.createHandler('order1'));
    $.subscribe('order', this.createHandler('order2'));
    $.subscribe('order.xyz', this.createHandler('order3'));
    $.subscribe('order.abc', this.createHandler('order4'));
    $.publish('order');
    assert.deepEqual(this.result, [
      ['order1'],
      ['order2'],
      ['order3'],
      ['order4']
    ], 'handlers should fire in the order in which they were bound.');
  });

  QUnit.test('arguments', function(assert) {
    $.subscribe('arguments', this.createHandler('arguments1'));
    $.subscribe('arguments.xyz', this.createHandler('arguments2'));
    $.subscribe('arguments.abc', this.createHandler('arguments3'));
    $.publish('arguments', [null, 'test 1 2 3', undefined, 9]);
    assert.deepEqual(this.result, [
      ['arguments1', null, 'test 1 2 3', undefined, 9],
      ['arguments2', null, 'test 1 2 3', undefined, 9],
      ['arguments3', null, 'test 1 2 3', undefined, 9]
    ], 'handlers should receive all passed arguments.');
  });

  QUnit.test('namespaces', function(assert) {
    $.subscribe('namespaces', this.createHandler('namespaces1'));
    $.subscribe('namespaces.xyz', this.createHandler('namespaces2'));
    $.subscribe('namespaces.abc', this.createHandler('namespaces3'));
    $.publish('namespaces.xyz', [8, 9]);
    assert.deepEqual(this.result, [
      ['namespaces2', 8, 9]
    ], 'publishing should support jquery event namespaces.');
  });

  QUnit.test('unsubscribe', function(assert) {
    $.subscribe('unsubscribe', this.createHandler('unsubscribe1'));
    $.subscribe('unsubscribe.xyz', this.createHandler('unsubscribe2'));
    $.subscribe('unsubscribe.abc', this.createHandler('unsubscribe3'));
    $.unsubscribe('unsubscribe.xyz');
    $.publish('unsubscribe', [8, 9]);
    assert.deepEqual(this.result, [
      ['unsubscribe1', 8, 9],
      ['unsubscribe3', 8, 9]
    ], 'unsubscribing should work.');
  });

}(jQuery));
