import React, { useState } from 'react';
import { Fingerprint, Lock, ShieldCheck, Unlock, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { hashPin } from '../services/storage';

function base64ToBuffer(b64: string): ArrayBuffer {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function bufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.byteLength; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

interface LockScreenProps {
  t: TranslationBundle;
  pinHash: string | null;
  webAuthnCredentialId: string | null;
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({
  t,
  pinHash,
  webAuthnCredentialId,
  onUnlock,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleBiometricUnlock = async () => {
    setError(null);
    if (!webAuthnCredentialId || !navigator.credentials || !window.PublicKeyCredential) {
      setError(t.biometricUnsupported);
      return;
    }
    try {
      const challenge = crypto.getRandomValues(new Uint8Array(32));
      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials: [
            {
              type: 'public-key',
              id: base64ToBuffer(webAuthnCredentialId),
            },
          ],
          userVerification: 'required',
          timeout: 45000,
        },
      });
      if (assertion) {
        onUnlock();
      }
    } catch {
      setError(t.biometricUnsupported);
    }
  };

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!pinHash) {
      onUnlock();
      return;
    }
    const candidateHash = await hashPin(pinInput.trim());
    if (candidateHash === pinHash) {
      setPinInput('');
      onUnlock();
    } else {
      setError(t.wrongPinError);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#FAF9F7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200 p-7 sm:p-8 shadow-sm space-y-6 text-center">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-[#F3ECEE] text-[#9D4E63] flex items-center justify-center">
          <Lock className="w-7 h-7" />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold text-stone-900">
            {t.lockedTitle}
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">{t.lockedSubtitle}</p>
        </div>

        {webAuthnCredentialId && (
          <button
            type="button"
            onClick={handleBiometricUnlock}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#3D7068] text-white text-sm font-semibold hover:bg-[#315B54] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Fingerprint className="w-5 h-5" />
            <span>{t.unlockBiometricButton}</span>
          </button>
        )}

        <form onSubmit={handlePinSubmit} className="space-y-3 text-start">
          <label className="block">
            <span className="block text-xs font-medium text-stone-600 mb-1.5">
              {t.enterPinLabel}
            </span>
            <input
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={t.pinPlaceholder}
              className="w-full min-h-[46px] rounded-xl border border-stone-300 bg-[#FAF9F7] px-4 py-2.5 text-center text-lg tracking-widest font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30 focus:border-[#9D4E63]"
            />
          </label>

          {error && (
            <p className="text-xs text-rose-700 text-center" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#9D4E63] text-white text-sm font-semibold hover:bg-[#873F52] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Unlock className="w-4 h-4" />
            <span>{t.unlockButton}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

interface LockSettingsModalProps {
  t: TranslationBundle;
  isOpen: boolean;
  lockEnabled: boolean;
  hasBiometric: boolean;
  onClose: () => void;
  onSaveLockConfig: (patch: {
    lockEnabled: boolean;
    pinHash?: string | null;
    webAuthnCredentialId?: string | null;
  }) => void;
  onLockNow: () => void;
}

export const LockSettingsModal: React.FC<LockSettingsModalProps> = ({
  t,
  isOpen,
  lockEnabled,
  hasBiometric,
  onClose,
  onSaveLockConfig,
  onLockNow,
}) => {
  const [pin, setPin] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSavePin = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = pin.trim();
    if (trimmed.length < 4) {
      setStatusMsg(t.pinPlaceholder);
      return;
    }
    const hashed = await hashPin(trimmed);
    onSaveLockConfig({ lockEnabled: true, pinHash: hashed });
    setPin('');
    setStatusMsg(t.savedToast);
  };

  const handleSetupBiometric = async () => {
    setStatusMsg(null);
    if (!window.PublicKeyCredential || !navigator.credentials) {
      setStatusMsg(t.biometricUnsupported);
      return;
    }
    try {
      const challenge = crypto.getRandomValues(new Uint8Array(32));
      const userId = crypto.getRandomValues(new Uint8Array(16));
      const cred = (await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: "Women's Care" },
          user: {
            id: userId,
            name: 'local-user',
            displayName: "Women's Care User",
          },
          pubKeyCredParams: [
            { alg: -7, type: 'public-key' },
            { alg: -257, type: 'public-key' },
          ],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'required',
          },
          timeout: 45000,
        },
      })) as PublicKeyCredential | null;

      if (cred && cred.rawId) {
        onSaveLockConfig({
          lockEnabled: true,
          webAuthnCredentialId: bufferToBase64(cred.rawId),
        });
        setStatusMsg(t.biometricReady);
      } else {
        setStatusMsg(t.biometricUnsupported);
      }
    } catch {
      setStatusMsg(t.biometricUnsupported);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-xl space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-semibold text-stone-900">
              {t.lockModalTitle}
            </h3>
            <p className="mt-1 text-sm text-stone-600 leading-relaxed">
              {t.lockModalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[40px] min-w-[40px] rounded-xl text-stone-500 hover:bg-stone-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSavePin} className="space-y-3">
          <label className="block">
            <span className="block text-sm font-medium text-stone-800 mb-1.5">
              {t.setPinLabel}
            </span>
            <input
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder={t.pinPlaceholder}
              className="w-full min-h-[44px] rounded-xl border border-stone-300 bg-[#FAF9F7] px-3.5 py-2 text-sm font-mono tracking-widest text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#9D4E63]/30"
            />
          </label>
          <button
            type="submit"
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#9D4E63] text-white text-sm font-semibold hover:bg-[#873F52] transition-colors cursor-pointer"
          >
            {t.savePinButton}
          </button>
        </form>

        <div className="border-t border-stone-100 pt-4 space-y-2.5">
          <button
            type="button"
            onClick={handleSetupBiometric}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-medium hover:bg-stone-50 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Fingerprint className="w-4 h-4 text-[#3D7068]" />
            <span>{t.setupBiometricButton}</span>
          </button>

          {hasBiometric && (
            <p className="text-xs text-[#3D7068] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.biometricReady}</span>
            </p>
          )}
        </div>

        {statusMsg && (
          <p className="text-xs text-stone-700 bg-[#FAF9F7] border border-stone-200 rounded-xl px-3.5 py-2.5 text-center">
            {statusMsg}
          </p>
        )}

        {lockEnabled && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-4">
            <button
              type="button"
              onClick={() => {
                onSaveLockConfig({
                  lockEnabled: false,
                  pinHash: null,
                  webAuthnCredentialId: null,
                });
                onClose();
              }}
              className="min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              {t.disableLockButton}
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onLockNow();
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.lockNowButton}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
