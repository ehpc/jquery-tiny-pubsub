'use strict';

var fs = require('fs');
var path = require('path');
var spawn = require('child_process').spawn;
var child = spawn(process.execPath, [require.resolve('grunt/bin/grunt'), 'watch:src', '--verbose'], { cwd: process.cwd(), env: process.env });
var output = '';
var started = false;
var finished = false;
var timer = setTimeout(function() {
  console.error('Timed out waiting for source watch tasks:\n' + output);
  child.kill();
  process.exitCode = 1;
}, 20000);
child.stderr.on('data', function(data) { process.stderr.write(data); });
child.stdout.on('data', function(data) {
  output += data.toString();
  if (!started && output.indexOf('Watching src/tiny-pubsub.js for changes.') !== -1) {
    started = true;
    var file = path.join(process.cwd(), 'src/tiny-pubsub.js');
    var changed = new Date(Date.now() + 2000);
    fs.utimesSync(file, changed, changed);
  }
  if (started && output.indexOf('jshint:src') !== -1 && output.indexOf('qunit:files') !== -1 && output.indexOf('Completed in') !== -1) {
    finished = true;
    clearTimeout(timer);
    child.kill();
  }
});
child.on('error', function(err) {
  clearTimeout(timer);
  console.error(err);
  process.exitCode = 1;
});
child.on('exit', function() {
  if (!finished) {
    clearTimeout(timer);
    console.error('Watch exited before its tasks completed:\n' + output);
    process.exitCode = 1;
  }
});
