"use strict";

var fs = require("fs");
var os = require("os");
var path = require("path");
var spawn = require("child_process").spawn;
var root = process.cwd();
var negative = process.argv[2] === "--negative";
var cwd = root;
if (negative) {
  cwd = fs.mkdtempSync(path.join(os.tmpdir(), "grunt-watch-negative-"));
  ["Gruntfile.js", ".jshintrc", "tiny-pubsub.jquery.json", "src", "test", "libs", "dist"].forEach(function(name) {
    fs.cpSync(path.join(root, name), path.join(cwd, name), { recursive: true });
  });
  fs.symlinkSync(path.join(root, "node_modules"), path.join(cwd, "node_modules"), "dir");
}
var child = spawn(process.execPath, [require.resolve("grunt/bin/grunt"), "watch:src", "--verbose"], { cwd: cwd, env: process.env });
var output = "";
var started = false;
var finished = false;
var timer = setTimeout(function() { finish(false, "Timed out waiting for source watch tasks"); }, 20000);
function finish(success, reason) {
  if (finished) return;
  finished = true;
  clearTimeout(timer);
  if (!success) {
    console.error(reason + "\n" + output);
    process.exitCode = 1;
  }
  child.kill();
}
function observe(data) {
  output += data.toString();
  if (!started && output.indexOf("Watching src/tiny-pubsub.js for changes.") !== -1) {
    started = true;
    var file = path.join(cwd, "src/tiny-pubsub.js");
    if (negative) {
      fs.appendFileSync(file, "\nvar __watch_negative_control__ = ;\n");
      console.error("Injected __watch_negative_control__ into isolated fixture");
    }
    else {
      var changed = new Date(Date.now() + 2000);
      fs.utimesSync(file, changed, changed);
    }
  }
  if (/Warning: Task .* failed|Aborted due to warnings|Fatal error|[1-9][0-9]* failed/.test(output)) {
    finish(false, "Triggered watch tasks failed");
  } else if (started && /Running "jshint:src"/.test(output) && /[1-9][0-9]* files? lint free/.test(output) &&
             output.indexOf("Testing test/tiny-pubsub.html") !== -1 && output.indexOf("Testing test/dist.html") !== -1 &&
             /[1-9][0-9]* tests completed in .*0 failed, 0 skipped, and 0 todo/.test(output) &&
             /Done[.]/.test(output) && /Completed in/.test(output)) {
    finish(true);
  }
}
child.stdout.on("data", observe);
child.stderr.on("data", observe);
child.on("error", function(err) { finish(false, String(err)); });
child.on("exit", function() {
  if (!finished) finish(false, "Watch exited before its tasks completed");
  if (negative) fs.rmSync(cwd, { recursive: true, force: true });
});
