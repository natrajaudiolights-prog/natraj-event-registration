"use client";

import { useEffect, useState } from "react";

import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  Settings2,
  Users,
  ScanQrCode,
  Save,
  ShieldCheck,
  LoaderCircle,
  CircleAlert,
  CheckCircle2,
} from "lucide-react";

import type { EventSettings } from "@/lib/settings-validation";

export default function EventSettingsForm() {
  const [settings, setSettings] =
    useState<EventSettings | null>(null);

  const [capacity, setCapacity] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/admin/settings", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (controller.signal.aborted) return;

        if (response.status === 401) {
          window.location.replace("/admin/login");
          return;
        }

        if (response.status === 403) {
          window.location.replace("/admin/unauthorized");
          return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load settings."
          );
        }

        if (controller.signal.aborted) return;

        setSettings(result.settings);

        setCapacity(
          result.settings.capacity === null
            ? ""
            : String(result.settings.capacity)
        );
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load settings."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  async function saveSettings() {
    if (!settings || saving) return;

    setError("");
    setSuccess("");

    const maxCapacity =
      capacity.trim() === ""
        ? null
        : Number(capacity);

    if (
      maxCapacity !== null &&
      (
        !Number.isInteger(maxCapacity) ||
        maxCapacity < 1 ||
        maxCapacity > 1000000
      )
    ) {
      setError("Please enter a valid capacity.");
      return;
    }

    if (!window.confirm("Save event settings?")) {
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        "/api/admin/settings",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            registration_open:
              settings.registration_open,
            gate_entry_open:
              settings.gate_entry_open,
            capacity: maxCapacity,
          }),
        }
      );

      if (response.status === 401) {
        window.location.replace("/admin/login");
        return;
      }

      if (response.status === 403) {
        window.location.replace("/admin/unauthorized");
        return;
      }

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to save settings."
        );
      }

      setSettings(result.settings);

      setCapacity(
        result.settings.capacity === null
          ? ""
          : String(result.settings.capacity)
      );

      setSuccess("Event settings saved successfully.");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="analytics-loading">
        <LoaderCircle
          size={32}
          className="admin-spinner"
        />
        <p>Loading event settings...</p>
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="analytics-error">
        <CircleAlert size={22} />
        {error || "Event settings unavailable."}
      </div>
    );
  }

  return (
    <div className="event-settings">

      <section className="settings-card">

        <div className="settings-heading">
          <Settings2 size={25} />
          <div>
            <h2>Event Information</h2>
            <p>Official event details</p>
          </div>
        </div>

        <div className="settings-event-title">
          <span>ORGANIZED BY {settings.organizer}</span>
          <h3>{settings.title}</h3>
        </div>

        <div className="settings-info-grid">

          <div>
            <CalendarDays size={20} />
            <span>
              {new Date(
                `${settings.event_date}T00:00:00+05:30`
              ).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kolkata",
              })}
            </span>
          </div>

          <div>
            <Clock size={20} />
            <span>
              {settings.start_time.slice(0, 5)} –{" "}
              {settings.end_time.slice(0, 5)} IST
            </span>
          </div>

          <div>
            <MapPin size={20} />
            <span>{settings.venue}</span>
          </div>

          <div>
            <Phone size={20} />
            <span>{settings.contact_number || "—"}</span>
          </div>

        </div>
      </section>

      <section className="settings-card">

        <div className="settings-heading">
          <ShieldCheck size={25} />
          <div>
            <h2>Registration & Entry Control</h2>
            <p>Manage event access and registrations</p>
          </div>
        </div>

        <div className="settings-control">

          <div className="settings-control-info">
            <Users size={24} />

            <div>
              <h3>Online Registration</h3>
              <p>
                Allow customers to register for the event.
              </p>

              <small>
                {settings.registration_open
                  ? "Registration Open"
                  : "Registration Closed"}
              </small>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-label="Online registration"
            aria-checked={settings.registration_open}
            disabled={saving}
            className={`settings-switch ${
              settings.registration_open ? "active" : ""
            }`}
            onClick={() => {
              setSuccess("");
              setSettings({
                ...settings,
                registration_open:
                  !settings.registration_open,
              });
            }}
          >
            <span />
          </button>

        </div>

        <div className="settings-control">

          <div className="settings-control-info">
            <ScanQrCode size={24} />

            <div>
              <h3>Gate Entry / QR Scanner</h3>
              <p>
                Enable QR check-in during event hours.
              </p>

              <small>
                {settings.gate_entry_open
                  ? "Gate Entry Enabled"
                  : "Gate Entry Disabled"}
              </small>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-label="Gate entry"
            aria-checked={settings.gate_entry_open}
            disabled={saving}
            className={`settings-switch ${
              settings.gate_entry_open ? "active" : ""
            }`}
            onClick={() => {
              setSuccess("");
              setSettings({
                ...settings,
                gate_entry_open:
                  !settings.gate_entry_open,
              });
            }}
          >
            <span />
          </button>

        </div>

        <div className="settings-capacity">

          <label htmlFor="event-capacity">
            Maximum Registration Capacity
          </label>

          <input
            id="event-capacity"
            type="number"
            min={1}
            max={1000000}
            placeholder="Unlimited"
            value={capacity}
            disabled={saving}
            onChange={(event) => {
              setSuccess("");
              setCapacity(event.target.value);
            }}
          />

          <small>
            Leave empty for unlimited registrations.
          </small>

        </div>

      </section>

      {error && (
        <div className="analytics-error" role="alert">
          <CircleAlert size={20} />
          {error}
        </div>
      )}

      {success && (
        <div className="settings-success" role="status">
          <CheckCircle2 size={20} />
          {success}
        </div>
      )}

      <div className="settings-actions">

        <p>
          Changes apply after saving.
        </p>

        <button
          type="button"
          className="settings-save"
          disabled={saving}
          onClick={saveSettings}
        >
          {saving ? (
            <LoaderCircle
              size={20}
              className="admin-spinner"
            />
          ) : (
            <Save size={20} />
          )}

          {saving ? "Saving..." : "Save Event Settings"}
        </button>

      </div>

    </div>
  );
}