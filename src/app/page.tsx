"use client";

import { useMemo, useRef, useState } from "react";
import { validateXmlWithDefault, ValidateResponse } from "@/lib/api";

type DocType = "nota" | "evento";

export default function Page() {
  const [docType, setDocType] = useState<DocType>("nota");
  const [xml, setXml] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Pronto para validar.");
  const [result, setResult] = useState<ValidateResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const canValidate = useMemo(() => !!xml && !loading, [xml, loading]);
  const xmlName = xml?.name || "Nenhum arquivo selecionado";

  function onPickClick() {
    fileInputRef.current?.click();
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] || null;
    if (!f) return;
    setXml(f);
    setResult(null);
    setStatus("XML carregado. Pronto para validar.");
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (!f) return;
    setXml(f);
    setResult(null);
    setStatus("XML carregado. Pronto para validar.");
  }

  function onDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (!dragOver) setDragOver(true);
  }

  function onDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  }

  function clearFile() {
    setXml(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setResult(null);
    setStatus("Pronto para validar.");
  }

  async function runValidate() {
    if (!xml) return;
    setLoading(true);
    setStatus("Validando…");
    setResult(null);
    try {
      const r = await validateXmlWithDefault(xml);
      setResult(r);
      setStatus(r.valid ? "Validação concluída sem erros." : "Validação concluída com erros.");
    } catch (e: any) {
      setResult({ valid: false, errors: [String(e?.message || e)], raw: "" });
      setStatus("Erro inesperado durante a validação.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="panel">
        <div className="panel-h">
          <h1 className="title-xl">Validador NFSe — XML × XSD</h1>
          <p className="subtle">Envie o XML. Os XSDs oficiais estão no servidor.</p>
        </div>
        <div className="panel-b">
          <div className="segmented">
            <button
              className={`seg-btn ${docType === "nota" ? "seg-active" : ""}`}
              onClick={() => setDocType("nota")}
              aria-pressed={docType === "nota"}
            >
              <span className="seg-ico">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 4h11l3 3v13H5z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M8 10h8M8 14h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              Nota
            </button>
            <button className="seg-btn seg-disabled" aria-disabled="true" aria-pressed={docType === "evento"}>
              <span className="seg-ico">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 7h14M5 12h10M5 17h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              Evento
              <span className="badge ml-6">Em breve</span>
            </button>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-h">
          <h2 className="title-lg">Arquivo</h2>
          <p className="subtle">Carregue o XML da sua NFSe/DPS.</p>
        </div>

        <div className="panel-b">
          <div
            className={`dropzone ${dragOver ? "dropzone-over" : ""}`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onPickClick(); }}
            aria-label="Área para arrastar e soltar o arquivo XML"
          >
            <div className="dz-ico">
              <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v10M8 9l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <rect x="3" y="13" width="18" height="7" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </div>
            <div className="dz-text">
              <div className="dz-title">Arraste o XML aqui</div>
              <div className="dz-sub">ou</div>
              <button className="btn btn-ghost" onClick={onPickClick} type="button">Escolher arquivo</button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xml,text/xml"
              className="dz-input"
              onChange={onFileChange}
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>

          <div className="file-card">
            <div className="file-ico">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3h7l4 4v14H7z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M9 12h6M9 15h4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <div className="file-info">
              <div className="file-name">{xmlName}</div>
              <div className="file-hint subtle">Use um XML no namespace correto.</div>
            </div>
            <div className="file-actions">
              <button className="btn btn-text" onClick={onPickClick} type="button">Trocar</button>
              {xml && (
                <button className="btn btn-text danger" onClick={clearFile} type="button">Remover</button>
              )}
            </div>
          </div>

          <div className="act-row">
            <button
              className="btn btn-primary btn-lg"
              disabled={!canValidate}
              onClick={runValidate}
              aria-label="Validar com XSDs do servidor"
            >
              {loading ? "Validando…" : "Validar XML"}
            </button>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-h">
          <h2 className="title-lg">Resultado</h2>
          <p className="subtle">{status}</p>
        </div>
        <div className="panel-b">
          {result?.valid && (
            <div className="alert ok">
              <span className="alert-ico">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              XML válido segundo os XSDs do servidor.
            </div>
          )}
          {!result?.valid && result && (
            <div className="alert err">
              <span className="alert-ico">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 8v5M12 16v.01" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M10.3 3.3l-7 12a2 2 0 0 0 1.7 3h14a2 2 0 0 0 1.7-3l-7-12a2 2 0 0 0-3.4 0z" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
              <div>
                <h3 className="title-sm">Erros encontrados</h3>
                <ul className="list">
                  {result.errors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {result && (
            <details className="raw">
              <summary>Detalhes técnicos (retorno da validação)</summary>
              <pre>{result.raw}</pre>
            </details>
          )}
        </div>
      </section>
    </>
  );
}
