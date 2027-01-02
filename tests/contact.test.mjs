// node tests/contact-server.mjs > /tmp/contact.log 2>&1
// Em outra janela, use uma aba nova e exclusiva do Orca:
// CONTACT_PAGE=<browserPageId> CONTACT_LOG=/tmp/contact.log node --test tests/contact.test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";

const { CONTACT_PAGE, CONTACT_LOG, CONTACT_SHOTS } = process.env;
assert.ok(CONTACT_PAGE && CONTACT_LOG);
const url = "http://localhost:3947/contato";
const message = "Gostaria de conversar sobre um projeto de energia.";

function browser(...args) {
  const output = execFileSync("/Applications/Orca.app/Contents/Resources/bin/orca", [
    "browser",
    ...args,
    "--page",
    CONTACT_PAGE,
    "--json",
  ]);
  const { result, error } = JSON.parse(output);
  assert.ifError(error);
  return result;
}
const evaluate = (js) => browser("eval", "--expression", js).value;
const fill = (id, value) => browser("fill", "--element", "#" + id, "--value", value);
async function openForm() {
  browser("goto", "--url", url);
  assert.equal(evaluate("location.href"), url);
  await delay(500);
}
async function screenshot(label, selector) {
  if (!CONTACT_SHOTS) return;
  evaluate(
    `document.querySelector('${selector}')?.scrollIntoView({block:'center',behavior:'instant'})`
  );
  await delay(400);
  copyFileSync(
    browser("screenshot").path,
    `${CONTACT_SHOTS}/${evaluate("innerWidth")}-${label}.png`
  );
}

for (const width of [390, 1280]) {
  test(`${width} e-mail`, async () => {
    browser(
      "viewport",
      "--width",
      String(width),
      "--height",
      "844",
      ...(width === 390 ? ["--mobile"] : [])
    );
    await openForm();
    if (evaluate("innerWidth") !== width) {
      const zoom = width / evaluate("innerWidth");
      browser(
        "viewport",
        "--width",
        String(Math.round(width * zoom)),
        "--height",
        String(Math.round(844 * zoom)),
        "--scale",
        String(1 / zoom)
      );
    }
    assert.equal(evaluate("innerWidth"), width);
    evaluate("document.querySelector('#email').focus()");
    fill("email", "invalid");
    assert.equal(evaluate("!!document.querySelector('#email-error')"), false);
    // A aba em segundo plano não emite focusout ao chamar blur() sem foco nativo.
    evaluate(`const field = document.querySelector('#email');
      const focused = document.hasFocus();
      field.blur();
      if (!focused) field.dispatchEvent(new FocusEvent('focusout', {bubbles: true}))`);
    await screenshot("email", "#email");
    await delay(100);
    const error = evaluate("document.querySelector('#email-error')?.innerText || ''");
    assert.equal(
      evaluate("document.querySelector('#email').getAttribute('aria-describedby')"),
      "email-error"
    );
    fill("email", "valid@example.test");
    await delay(100);
    assert.equal(evaluate("!!document.querySelector('#email-error')"), false);
    assert.match(error, /Confira o e-mail/);
  });

  for (const scenario of ["reject", "success", "timeout", "network"]) {
    test(`${width} ${scenario}`, async () => {
      await openForm();
      const email = scenario + "@example.test";
      fill("name", "Test Contact");
      fill("email", email);
      fill("message", message);
      evaluate(`window.addEventListener("error", () => window.pageError = true);
        window.addEventListener("unhandledrejection", () => window.pageError = true);
        const button = document.querySelector('form button[type=submit]');
        button.scrollIntoView({block:'center',behavior:'instant'});
        const start = performance.now();
        const observer = new MutationObserver(() => {
          if (button.disabled && button.innerText.includes("Enviando")) {
            window.feedback = performance.now() - start;
            observer.disconnect();
          }
        });
        observer.observe(button, {attributes:true, childList:true, subtree:true, characterData:true});
        button.click()`);
      const end = Date.now() + 13000;
      while (
        Date.now() < end &&
        !evaluate(
          `location.pathname === '/obrigado' || !!document.querySelector('form p[role=alert]')`
        )
      ) {
        await delay(200);
      }
      await screenshot(
        scenario,
        evaluate("document.forms.length")
          ? "form p[role=alert], form button[type=submit]"
          : "h1"
      );
      const state = evaluate(`({
        status: performance.getEntriesByType('resource').find(r => r.name.endsWith('/api/contact'))?.responseStatus,
        path: location.pathname,
        success: document.body.innerText.includes('Sua mensagem chegou.'),
        alert: document.querySelector('form p[role=alert]')?.innerText || '',
        message: document.querySelector('#message')?.value,
        email: document.querySelector('#email')?.value,
        feedback: window.feedback
      })`);
      console.log(scenario, state);
      assert.equal(evaluate("!!window.pageError"), false);
      if (scenario === "success") {
        assert.equal(state.status, 200);
        assert.equal(state.path, "/obrigado");
        assert.ok(state.success);
        assert.equal(state.alert, "");
        return;
      }
      assert.ok(state.status >= 400, "A rota deve devolver erro");
      assert.equal(state.path, "/contato");
      assert.equal(state.success, false);
      assert.equal(state.message, message);
      assert.equal(state.email, email);
      assert.ok(state.feedback <= 100);
      if (scenario === "reject") {
        assert.match(state.alert, /Não foi possível enviar agora/);
        const log = readFileSync(CONTACT_LOG, "utf8");
        assert.match(log, /validation_error.*422/);
        assert.doesNotMatch(
          log,
          /example\.test|Test Contact|re_test_contact_only|projeto de energia/
        );
      } else {
        assert.match(state.alert, /Não foi possível confirmar.*pode ter sido enviada/);
        assert.doesNotMatch(state.alert, /Não foi possível enviar agora/);
      }
    });
  }
}
