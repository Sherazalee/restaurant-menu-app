"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import type { Dish } from "@/lib/menu";

type MenuState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; dishes: Dish[] };

type Editor =
  | { mode: "add" }
  | { mode: "edit" | "delete"; dish: Dish };

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

async function menuRequest(path = "", init?: RequestInit) {
  let response: Response;
  try {
    response = await fetch(`/api/menu${path}`, { cache: "no-store", ...init });
  } catch {
    throw new Error("Could not reach the menu. Check your connection and try again.");
  }
  if (response.status === 204) return;
  const body = await response.json().catch(() => null);
  if (!response.ok || body === null) {
    throw new Error(body?.error ?? "The menu request failed. Please try again.");
  }
  return body;
}

export default function Menu() {
  const [menu, setMenu] = useState<MenuState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const menuTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    menuRequest("", { signal: controller.signal })
      .then((dishes: Dish[]) => {
        if (!controller.signal.aborted) setMenu({ status: "ready", dishes });
      })
      .catch((failure: Error) => {
        if (!controller.signal.aborted) setMenu({ status: "error", message: failure.message });
      });
    return () => controller.abort();
  }, [attempt]);

  function reload() {
    setMenu({ status: "loading" });
    setAttempt((count) => count + 1);
  }

  useEffect(() => {
    if (editor && !dialog.current?.open) dialog.current?.showModal();
  }, [editor]);

  function openEditor(next: Editor) {
    setError("");
    setNotice("");
    setEditor(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || saving) return;

    const deleting = editor.mode === "delete";
    const adding = editor.mode === "add";
    const id = adding ? null : editor.dish.id;
    const fields = new FormData(event.currentTarget);
    setSaving(true);
    setError("");

    try {
      const dish: Dish | undefined = await menuRequest(adding ? "" : `/${id}`, {
        method: deleting ? "DELETE" : adding ? "POST" : "PATCH",
        ...(deleting ? {} : {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(fields)),
        }),
      });

      setMenu((current) => {
        if (current.status !== "ready") return current;
        if (deleting) return { status: "ready", dishes: current.dishes.filter((item) => item.id !== id) };
        if (!dish) return current;
        const dishes = adding
          ? [...current.dishes, dish]
          : current.dishes.map((item) => item.id === dish.id ? dish : item);
        return { status: "ready", dishes: dishes.sort((first, second) => first.id - second.id) };
      });
      setNotice(deleting ? "Dish deleted." : adding ? "Dish added." : "Dish updated.");
      dialog.current?.close();
      if (menu.status === "error") reload();
      if (deleting) menuTitle.current?.focus();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const existingDish = editor && editor.mode !== "add" ? editor.dish : undefined;

  return (
    <section className="menu-section shell" id="menu" aria-labelledby="menu-title">
      <div className="menu-heading">
        <div>
          <p className="eyebrow menu-eyebrow">Saffron &amp; Stone</p>
          <h2 id="menu-title" ref={menuTitle} tabIndex={-1}>The Menu</h2>
        </div>
        <button className="button button-outline" type="button" disabled={menu.status === "loading"} onClick={() => openEditor({ mode: "add" })}>
          <span aria-hidden="true">＋</span> Add dish
        </button>
      </div>

      <p className="notice" role="status">{notice}</p>
      {menu.status === "loading" && <div className="menu-state" role="status">Loading the menu…</div>}
      {menu.status === "error" && (
        <div className="menu-state">
          <div role="alert">
            <h3>The menu is unavailable</h3>
            <p>{menu.message}</p>
          </div>
          <button type="button" className="button button-outline" onClick={reload}>Try again</button>
        </div>
      )}
      {menu.status === "ready" && (
        menu.dishes.length === 0 ? (
          <div className="menu-state">
            <h3>No dishes yet</h3>
            <p>Use Add dish to create the first menu item.</p>
          </div>
        ) : (
          <ul className="dish-list">
            {menu.dishes.map((dish) => (
              <li className="dish" key={dish.id}>
                <div className="dish-title">
                  <h3>{dish.name}</h3>
                  <span className="price">{currency.format(Number(dish.price))}</span>
                </div>
                <p>{dish.description}</p>
                <div className="dish-actions">
                  <button type="button" aria-label={`Edit ${dish.name}`} onClick={() => openEditor({ mode: "edit", dish })}>Edit</button>
                  <button type="button" aria-label={`Delete ${dish.name}`} onClick={() => openEditor({ mode: "delete", dish })}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )
      )}

      <dialog ref={dialog} aria-labelledby="dialog-title" className="dish-dialog"
        onClose={() => setEditor(null)} onCancel={(event) => { if (saving) event.preventDefault(); }}>
        {editor && (
          <form onSubmit={submit} aria-busy={saving}>
            <h2 id="dialog-title">{editor.mode === "delete" ? "Delete dish?" : editor.mode === "edit" ? "Edit dish" : "Add a dish"}</h2>
            {editor.mode === "delete" ? (
              <p>Remove <strong>{editor.dish.name}</strong> from the menu? This action is permanent.</p>
            ) : (
              <div className="fields">
                <label>Dish name<input name="name" defaultValue={existingDish?.name} maxLength={100} required disabled={saving} /></label>
                <label>Price (USD)<input name="price" type="number" inputMode="decimal" min="0.01" max="999999.99" step="0.01" defaultValue={existingDish?.price} required disabled={saving} /></label>
                <label>Description<textarea name="description" defaultValue={existingDish?.description} rows={4} maxLength={500} required disabled={saving} /></label>
              </div>
            )}
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="dialog-actions">
              <button className="button button-outline" type="button" disabled={saving} onClick={() => dialog.current?.close()}>Cancel</button>
              <button className={`button ${editor.mode === "delete" ? "button-danger" : "button-solid"}`} disabled={saving}>
                {saving ? "Working…" : editor.mode === "delete" ? "Delete dish" : "Save dish"}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </section>
  );
}
