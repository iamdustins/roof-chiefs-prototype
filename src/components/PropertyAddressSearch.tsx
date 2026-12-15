"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { ArrowRight, Loader2, MapPin } from "lucide-react";
import {
  isCompleteAddress,
  matchesStreet,
  streetPrefix,
} from "@/data/demoAddresses";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSave: (address: string, fromMap: boolean) => void;
  error: string;
};

export function PropertyAddressSearch({
  value,
  onChange,
  onSave,
  error,
}: Props) {
  const [editedValue, setEditedValue] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [response, setResponse] = useState<{
    prefix: string;
    results: string[];
    failed: boolean;
  }>();
  const complete = isCompleteAddress(value);
  const remote = !complete && open ? streetPrefix(value) : "";
  const current = response?.prefix === remote ? response : undefined;
  const loading = Boolean(remote && !current);
  // The provider sees at most 22 characters. Check the rest locally too.
  const results =
    current?.results.filter((address) =>
      matchesStreet(address.split(",")[0], value),
    ) ?? [];

  useEffect(() => {
    if (!remote) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/address-lookup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prefix: remote }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Lookup unavailable");
        const data = await res.json();
        if (!controller.signal.aborted) {
          setResponse({ prefix: remote, results: data.results, failed: false });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResponse({ prefix: remote, results: [], failed: true });
        }
      }
    }, 220);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [remote]);

  // A paste, browser autofill or finished ZIP should work even without map results.
  // Don't submit an address restored from another part of the website.
  const saveTyped = useEffectEvent(() => onSave(value, false));
  useEffect(() => {
    if (editedValue !== value || !complete) return;
    const timer = setTimeout(() => saveTyped(), 650);
    return () => clearTimeout(timer);
  }, [editedValue, complete, value]);

  function choose(index: number) {
    onSave(results[index], true);
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (results[active]) choose(active);
        else onSave(value, false);
      }}
    >
      <div>
        <h2 className="font-display text-3xl font-bold uppercase">
          Do we serve your area?
        </h2>
        <p className="mt-1 text-sm text-slate-100">
          Check your address. No phone call or meeting required.
        </p>
      </div>
      <label
        htmlFor="hero-address-input"
        className="block text-sm font-semibold text-slate-100"
      >
        Property address
      </label>
      <div className="flex relative items-center bg-white rounded-xl p-1.5 focus-within:ring-2 focus-within:ring-orange-400">
        <MapPin
          className="ml-2 mr-2 size-4 text-[#EA580C] shrink-0"
          aria-hidden
        />
        <input
          id="hero-address-input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={results.length > 0}
          aria-controls="hero-address-suggestions"
          aria-activedescendant={
            results[active] ? "hero-result-" + active : undefined
          }
          aria-describedby="hero-lookup-help"
          className="min-w-0 flex-1 py-2 text-base sm:text-sm font-medium text-slate-900 placeholder:text-slate-500 outline-none"
          autoComplete="off"
          spellCheck={false}
          maxLength={180}
          value={value}
          placeholder="Start typing a street address"
          onChange={(e) => {
            setEditedValue(e.target.value);
            setOpen(true);
            setActive(-1);
            onChange(e.target.value);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setOpen(false);
            setActive(-1);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              setActive(-1);
            }
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              setOpen(true);
              if (results.length) {
                setActive(
                  event.key === "ArrowDown"
                    ? (active + 1) % results.length
                    : active <= 0
                      ? results.length - 1
                      : active - 1,
                );
              }
            }
          }}
        />
        <button
          type="submit"
          aria-label="Check coverage"
          className="size-10 shrink-0 rounded-lg bg-[#EA580C] hover:bg-orange-700 text-white cursor-pointer grid place-items-center"
        >
          {loading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <ArrowRight size={19} />
          )}
        </button>
      </div>
      <ul
        id="hero-address-suggestions"
        role="listbox"
        aria-label="Texas address suggestions"
        hidden={!results.length}
        className="rounded-xl bg-white text-slate-900 overflow-hidden divide-y divide-slate-200"
      >
        {results.map((address, index) => (
          <li
            key={address}
            id={"hero-result-" + index}
            role="option"
            aria-selected={index === active}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => choose(index)}
            className="px-3 py-2.5 text-sm font-semibold cursor-pointer hover:bg-orange-50 aria-selected:bg-orange-100"
          >
            {address}
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="text-xs text-orange-200">
        {error ? (
          <p role="alert">{error}</p>
        ) : current?.failed ? (
          "Map search is unavailable. Type the street, city, TX and ZIP."
        ) : current && !results.length ? (
          "No match yet. Keep typing or enter the street, city, TX and ZIP."
        ) : results.length ? (
          "Select your property to save it and continue."
        ) : null}
      </div>
      <p
        id="hero-lookup-help"
        className="text-xs leading-relaxed text-slate-200"
      >
        Demo • Esri uses the street prefix for suggestions. Selecting or
        completing an address saves it in this tab. Use sample details.
      </p>
    </form>
  );
}
