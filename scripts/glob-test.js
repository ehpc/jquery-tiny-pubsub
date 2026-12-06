'use strict';

var assert = require('assert');
var fs = require('fs');
var os = require('os');
var path = require('path');
var grunt = require('grunt');
var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'grunt-{glob}-'));
try {
  fs.mkdirSync(path.join(dir, 'keep'));
  fs.mkdirSync(path.join(dir, 'skip'));
  fs.writeFileSync(path.join(dir, 'keep', 'one.js'), 'one');
  fs.writeFileSync(path.join(dir, 'skip', 'two.js'), 'two');
  assert.deepStrictEqual(grunt.file.expand({ cwd: dir }, ['**/*.js', '!skip/**']), ['keep/one.js']);
  assert.deepStrictEqual(grunt.file.expand({ cwd: dir, ignore: [path.join(dir, 'skip/**')] }, ['**/*.js']), ['keep/one.js']);
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
