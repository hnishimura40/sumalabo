import { isReviewOrigin } from "./review-origin.mjs";

// Credentials live in this page's memory until the operator closes or reloads it.
let operatorCode = "";

function requestCode() {
  const dialog = document.createElement("dialog");
  const form = document.createElement("form");
  form.method = "dialog";
  const label = document.createElement("label");
  label.textContent = "運営者コード（有効期間24時間） ";
  const input = document.createElement("input");
  input.type = "password";
  input.autocomplete = "off";
  input.spellcheck = false;
  label.append(input);
  const submit = document.createElement("button");
  submit.value = "submit";
  submit.textContent = "認証する";
  const cancel = document.createElement("button");
  cancel.value = "cancel";
  cancel.textContent = "キャンセル";
  form.append(label, submit, cancel);
  dialog.append(form);
  document.body.append(dialog);
  return new Promise(resolve => {
    dialog.addEventListener("close", () => {
      const code = dialog.returnValue === "submit" ? input.value.trim() : "";
      dialog.remove();
      resolve(code);
    }, { once: true });
    dialog.showModal();
    input.focus();
  });
}

export async function reviewFetch(path, options = {}, interactive = true) {
  if (!isReviewOrigin(location.origin)) throw new Error("このサイトでは運営者コードを使用できません。");
  if (!["/api/review-items", "/api/veto-preview", "/api/push/subscribe"].includes(path)) throw new Error("認証先のURLが不正です。");
  const send = () => {
    const headers = new Headers(options.headers);
    if (operatorCode) headers.set("X-Review-Operator", operatorCode);
    return fetch(path, { ...options, headers, cache: "no-store", redirect: "error", mode: "same-origin" });
  };
  let response = await send();
  if (response.status === 401) {
    operatorCode = interactive ? await requestCode() : "";
    if (operatorCode) {
      response = await send();
      if (response.status === 401) operatorCode = "";
    }
  }
  return response;
}
