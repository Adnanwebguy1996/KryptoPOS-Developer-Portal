"use client";
import { useState, type FormEvent } from "react";

type ApiKey = { id: string; name: string; key_prefix: string; scopes: string[]; environment: "test" | "live"; created_at: string; last_used_at: string | null; revoked_at: string | null; };
const availableScopes = ["payments:read", "payments:write", "webhooks:read", "webhooks:write"];

export function ApiKeyManager({ initialKeys }: { initialKeys: ApiKey[] }) {
  const [keys, setKeys] = useState(initialKeys);
  const [name, setName] = useState("My integration");
  const [environment, setEnvironment] = useState<"test" | "live">("test");
  const [scopes, setScopes] = useState<string[]>(["payments:read", "payments:write"]);
  const [secret, setSecret] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function createKey(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setNotice(""); setSecret("");
    try {
      const response = await fetch("/api/keys", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, environment, scopes }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not create API key.");
      setKeys(current => [result.key, ...current]); setSecret(result.secret);
      setNotice("API key created. Copy it now; the full secret will not be shown again.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not create API key."); }
    finally { setBusy(false); }
  }

  async function revokeKey(id: string) {
    if (!window.confirm("Revoke this API key? Any integration using it will stop authenticating.")) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch(`/api/keys/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not revoke API key.");
      setKeys(current => current.map(key => key.id === id ? { ...key, revoked_at: new Date().toISOString() } : key));
      setNotice("API key revoked.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not revoke API key."); }
    finally { setBusy(false); }
  }

  async function copySecret() {
    try { await navigator.clipboard.writeText(secret); setNotice("API key copied. Store it in your server's secret manager."); }
    catch { setNotice("Clipboard access failed. Select and copy the secret manually."); }
  }

  return <div className="key-manager">
    <section className="dashboard-panel">
      <div className="panel-heading"><div><p className="eyebrow">CREDENTIALS</p><h2>Create an API key</h2></div><span className="panel-tag">SECRET SHOWN ONCE</span></div>
      <form className="key-form" onSubmit={createKey}>
        <label htmlFor="key-name">Key name</label>
        <input id="key-name" value={name} maxLength={80} onChange={e => setName(e.target.value)} required />
        <div className="key-form-row">
          <div><label htmlFor="key-environment">Environment</label><select id="key-environment" value={environment} onChange={e => setEnvironment(e.target.value as "test" | "live")}><option value="test">Test</option><option value="live" disabled>Live (coming soon)</option></select></div>
          <div><label>Permissions</label><div className="scope-grid">{availableScopes.map(scope => <label className="scope-option" key={scope}><input type="checkbox" checked={scopes.includes(scope)} onChange={e => setScopes(current => e.target.checked ? [...current, scope] : current.filter(item => item !== scope))} />{scope}</label>)}</div></div>
        </div>
        <button className="button button-primary" disabled={busy || scopes.length === 0}>{busy ? "Working…" : "Generate API key"}</button>
      </form>
      {secret && <div className="secret-reveal"><strong>Copy your new API key now</strong><code>{secret}</code><button type="button" onClick={copySecret}>Copy secret</button><p>This full value is not stored and cannot be recovered after you leave this page.</p></div>}
      {error && <p className="form-error" role="alert">{error}</p>}
      {notice && <p className="form-success" role="status">{notice}</p>}
    </section>
    <section className="dashboard-panel">
      <div className="panel-heading"><div><p className="eyebrow">YOUR INTEGRATIONS</p><h2>API keys</h2></div><span className="panel-tag">{keys.length} TOTAL</span></div>
      {keys.length === 0 ? <p className="empty-state">No API keys yet. Create a test key to start preparing your integration.</p> : <div className="key-list">{keys.map(key => <article className={key.revoked_at ? "key-item key-revoked" : "key-item"} key={key.id}><div className="key-item-main"><strong>{key.name}</strong><code>{key.key_prefix}••••••••••</code><span>{key.environment.toUpperCase()} · {key.scopes.join(", ")}</span></div><div className="key-item-actions"><span className={key.revoked_at ? "key-status revoked" : "key-status"}>{key.revoked_at ? "Revoked" : "Active"}</span>{!key.revoked_at && <button type="button" disabled={busy} onClick={() => revokeKey(key.id)}>Revoke</button>}</div></article>)}</div>}
    </section>
  </div>;
}
