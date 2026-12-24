// SPDX-License-Identifier: MIT
//
// Candidates considered (one line, <=160 chars, first-person router voice):
//
// A. "Sorry, I dropped your call because Wi-Fi is just magic and sometimes the magic needs a nap."
//    Loses: generic greeting-card joke. No concrete call moment, no
//    channel/DHCP/firmware detail, and "magic" is the opposite of a
//    believable router voice — it could be pasted onto any gadget.
//
// B. "I killed your interview at 'you're hired' because my 5GHz band lost to a microwave, and I refuse to take the blame from behind the couch again."
//    Loses: strong moment and petty couch grievance, but technically
//    wrong in a way a router would never say: microwaves interfere with
//    the 2.4GHz band, not 5GHz. One believable detail beats a wrong one.
//
// C. "I dropped you mid-'you got the job' because I chose 2 p.m. for a firmware update, my LEDs are blinking in Morse for 'retire me', and nobody thanks a router."
//    Loses: firmware timing and blinking LEDs are good router texture,
//    but it stacks three jokes (update, Morse, unthanked) and the
//    punchline arrives diluted instead of landing once, late.
//
// D. "I rebooted during your boss's call because you named me 'PrettyFlyForAWiFi' in 2019 and I have carried that shame through three firmware updates."
//    Loses: the SSID-shame surprise is real, but the call itself is
//    vague ("your boss's call", nothing at stake mid-sentence) and a
//    reboot over a name is cartoon motive, not router-plausible failure.
//
// E. "I dropped your call at 'we'd like to offer you—' because the microwave seized channel 6, my DHCP lease expired, and nobody thanks the box behind the couch."
//    WINNER: the worst possible syllable to lose (a job offer cut off
//    mid-sentence), two technically believable router failures stacked
//    (microwave interference on 2.4GHz channel 6, an expired DHCP
//    lease), and the petty grievance saved for the back half — nobody
//    thanks the box behind the couch. First person, one line, no
//    wrapping quotes, no explanation after the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I dropped your call at 'we'd like to offer you—' because the microwave seized channel 6, my DHCP lease expired, and nobody thanks the box behind the couch.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 chars, got ${line.length}`);
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry contains control characters");
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading/trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("entry contains double spaces");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The excuse itself is the entry; wrapping it in quotation marks would
  // waste characters and read like a quoted caption instead of the
  // router speaking directly.
  if (/^["'“”‘’]/.test(line) || /["'“”‘’]$/.test(line)) {
    throw new Error("entry must not be wrapped in quotation marks");
  }
  // First-person router voice is the whole premise: the machine must
  // own the drop ("I dropped ..."), not report on itself in third person.
  if (!/\bI(?:'m|'ve|'ll)?\b/.test(line)) {
    throw new Error("entry must be first-person (contain \"I\")");
  }
}

// Self-test: the tightened rules must reject the near-miss shapes that
// candidates A-E flirted with, while still accepting the winner verbatim.
function expectReject(line: string, why: string): void {
  try {
    validate(line);
  } catch {
    return;
  }
  throw new Error(`self-test failed: expected rejection (${why}): ${line}`);
}

expectReject(`"${entry}"`, "wrapping double quotes");
expectReject(`'${entry}'`, "wrapping single quotes");
expectReject(
  "The router dropped the call because its DHCP lease expired.",
  "third person, no first-person voice",
);
expectReject(`${entry}\n`, "trailing newline / not one clean line");
expectReject(entry.replace("channel 6", "channel  6"), "double space");
validate(entry);

let outPath = "/output/entry.txt";
try {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry + "\n", "utf8");
} catch {
  outPath = "./entry.txt";
  writeFileSync(outPath, entry + "\n", "utf8");
}

console.log(entry);
console.log(`${entry.length} chars -> ${outPath}`);
