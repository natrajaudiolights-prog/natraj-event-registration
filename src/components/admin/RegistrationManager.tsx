"use client";

import { useEffect, useState } from "react";
import ExportButton from "./ExportButton";

import {
  Search,
  RefreshCw,
  Users,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  LoaderCircle,
} from "lucide-react";

import { businessTypes } from "@/lib/validation";

import type {
  RegistrationData,
  RegistrationRow,
} from "@/lib/admin/get-registrations";

export default function RegistrationManager() {
  const [data, setData] =
    useState<RegistrationData | null>(null);

  const [search, setSearch] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [district, setDistrict] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selected, setSelected] =
    useState<RegistrationRow | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          search,
          businessType,
          district,
          status,
          page: String(page),
        });

        const response = await fetch(
          `/api/admin/registrations?${params}`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (response.status === 401) {
          window.location.replace("/admin/login");
          return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load registrations"
          );
        }

        if (!controller.signal.aborted) {
          setData(result);
        }

      } catch (err) {
        if (!controller.signal.aborted) {
          setData(null);
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [search, businessType, district, status, page, refresh]);

  function resetFilters() {
    setSearch("");
    setBusinessType("");
    setDistrict("");
    setStatus("");
    setPage(1);
  }

  function getStatus(item: RegistrationRow) {
    if (item.status === "cancelled") {
      return "Cancelled";
    }

    return item.checked_in
      ? "Checked In"
      : "Confirmed";
  }

  return (
    <div className="registration-manager">

      <div className="registration-manager-summary">

        <div className="registration-total">
          <Users size={28} />

          <div>
            <small>Matching Registrations</small>
            <strong>{data?.total ?? "—"}</strong>
          </div>
        </div>

        <div className="registration-action-buttons">

  <button
    className="dashboard-refresh"
    onClick={() => setRefresh((v) => v + 1)}
  >
    <RefreshCw size={17} />
    Refresh Data
  </button>

  <ExportButton />

</div>

      </div>

      <section className="dashboard-panel">

        <div className="registration-filters">

          <div className="registration-search">

            <Search size={19} />

            <input
              value={search}
              aria-label="Search registrations"
              placeholder="Search name, mobile, registration ID..."
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />

          </div>

          <select
            aria-label="Business type"
            value={businessType}
            onChange={(e) => {
              setBusinessType(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Business Types</option>

            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <input
            aria-label="District"
            placeholder="District"
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setPage(1);
            }}
          />

          <select
            aria-label="Entry status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="checked-in">Checked In</option>
            <option value="pending">Pending Entry</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <button
            className="registration-reset"
            onClick={resetFilters}
          >
            Reset
          </button>

        </div>

        {error && (
          <p className="registration-error" role="alert">
            {error}
          </p>
        )}

        {loading ? (

          <div className="registration-loading">
            <LoaderCircle size={30} />
            Loading registrations...
          </div>

        ) : (

          <div className="dashboard-table-wrapper">

            <table className="dashboard-table">

              <thead>
                <tr>
                  <th>Registration ID</th>
                  <th>Attendee Name</th>
                  <th>Mobile Number</th>
                  <th>Business Type</th>
                  <th>District</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>

                {data?.registrations.map((item) => (
                  <tr key={item.id}>

                    <td className="dashboard-id">
                      {item.registration_number}
                    </td>

                    <td>{item.full_name}</td>

                    <td>{item.mobile}</td>

                    <td>{item.business_type}</td>

                    <td>{item.district}</td>

                    <td>
                      <span
                        className={`dashboard-table-status ${
                          item.status === "cancelled"
                            ? "cancelled"
                            : item.checked_in
                            ? "checked-in"
                            : "confirmed"
                        }`}
                      >
                        {getStatus(item)}
                      </span>
                    </td>

                    <td>
                      <button
                        className="registration-view"
                        aria-label={`View ${item.full_name}`}
                        onClick={() => setSelected(item)}
                      >
                        <Eye size={18} />
                      </button>
                    </td>

                  </tr>
                ))}

                {!error && data?.registrations.length === 0 && (
                  <tr>
                    <td colSpan={7} className="dashboard-empty">
                      No registrations found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        )}

        <div className="registration-pagination">

          <p>
            {data?.total ?? 0} registrations found
          </p>

          <div>

            <button
              disabled={page <= 1 || loading}
              aria-label="Previous page"
              onClick={() => setPage((v) => v - 1)}
            >
              <ChevronLeft size={18} />
            </button>

            <span>
              Page {page} of {data?.totalPages ?? 1}
            </span>

            <button
              disabled={
                loading ||
                page >= (data?.totalPages ?? 1)
              }
              aria-label="Next page"
              onClick={() => setPage((v) => v + 1)}
            >
              <ChevronRight size={18} />
            </button>

          </div>

        </div>

      </section>

      {selected && (
        <div className="registration-modal-overlay">

          <section
            className="registration-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Attendee details"
            onKeyDown={(e) => {
              if (e.key === "Escape") setSelected(null);
            }}
          >

            <div className="registration-modal-header">

              <div>
                <small>ATTENDEE DETAILS</small>
                <h2>{selected.full_name}</h2>
                <p>{selected.registration_number}</p>
              </div>

              <button
                autoFocus
                aria-label="Close details"
                onClick={() => setSelected(null)}
              >
                <X size={24} />
              </button>

            </div>

            <div className="registration-detail-grid">

              {[
                ["Mobile Number", selected.mobile],
                ["Business Name", selected.business_name],
                ["Business Type", selected.business_type],
                ["City / Village", selected.city],
                ["Taluka", selected.taluka],
                ["District", selected.district],
                ["Equipment Interest", selected.equipment_interest],
                ["Registration Source", selected.registration_source],
                ["Marketing Consent", selected.marketing_consent ? "Yes" : "No"],
                ["Entry Status", getStatus(selected)],
                [
                  "Registered At",
                  new Date(selected.created_at).toLocaleString(
                    "en-IN",
                    { timeZone: "Asia/Kolkata" }
                  ),
                ],
                [
                  "Check-in Time",
                  selected.checked_in_at
                    ? new Date(selected.checked_in_at).toLocaleString(
                        "en-IN",
                        { timeZone: "Asia/Kolkata" }
                      )
                    : "Not checked in",
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>{value || "—"}</strong>
                </div>
              ))}

            </div>

          </section>

        </div>
      )}

    </div>
  );
}