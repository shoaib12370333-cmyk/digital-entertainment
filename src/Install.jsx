import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Icon, Modal } from "./ui.jsx";

/* "Get the app".
   Android: the admin's APK link if there is one, otherwise the browser's own install prompt.
   iPhone / iPad: Safari has no install prompt, so we show the two taps.
   Nothing is shown once the site is already running as an app. */
export const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isInstalled = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

export default function InstallButton({ apkLink, className = "btn btn-ghost btn-lg" }) {
  const [prompt, setPrompt] = useState(() => window.deInstallPrompt || null);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    const ready = () => setPrompt(window.deInstallPrompt || null);
    ready();
    window.addEventListener("de-install-ready", ready);
    return () => window.removeEventListener("de-install-ready", ready);
  }, []);

  if (isInstalled()) return null;

  if (/Android/i.test(navigator.userAgent) && apkLink) {
    return (
      <a className={className} href={apkLink} download rel="noopener noreferrer">
        <Icon name="download" size={18} /> Download app (APK)
      </a>
    );
  }

  const ios = isIOS();
  if (!ios && !prompt) return null;

  const install = async () => {
    if (ios) { setHelp(true); return; }
    prompt.prompt();
    await prompt.userChoice;
    window.deInstallPrompt = null; // an install prompt can only be used once
    setPrompt(null);
  };

  return (
    <>
      <button type="button" className={className} onClick={install}>
        <Icon name="download" size={18} /> Install app
      </button>
      {help
        ? createPortal(
            <Modal title="Add to your iPhone" onClose={() => setHelp(false)}>
              <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9 }}>
                <li>Tap the <b>Share</b> button <Icon name="upload" size={15} style={{ verticalAlign: "-2px" }} /> in your browser.</li>
                <li>Scroll down and tap <b>Add to Home Screen</b>.</li>
                <li>Tap <b>Add</b>. The 777 icon appears with your other apps.</li>
              </ol>
            </Modal>,
            document.body
          )
        : null}
    </>
  );
}
