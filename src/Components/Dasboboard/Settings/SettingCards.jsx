import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaBell, FaLock, FaShieldAlt } from "react-icons/fa";
import { APIsRequestService } from "../../../Services/APIsRequestService";
import { useAuth } from "../../../Context/useAuth";

export default function SettingsCard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleDeleteAccount = async () => {
    if (!window.confirm("Delete your provider account and associated data? This cannot be undone.")) return;

    try {
      const response = await APIsRequestService.DeleteAccountAPI();
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message || "Unable to delete account");
      logout();
      navigate("/login", { replace: true });
      toast.success(payload.message || "Account deleted");
    } catch (error) {
      toast.error(error.message || "Unable to delete account");
    }
  };

  return (
    <div className="p-6">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm" aria-labelledby="settings-security-title">
          <div className="mb-5 flex items-center gap-4">
            <span className="rounded-lg bg-gray-100 p-3 text-gray-800"><FaShieldAlt aria-hidden="true" /></span>
            <div>
              <h2 id="settings-security-title" className="font-semibold">Security</h2>
              <p className="text-sm text-gray-500">Account security options</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-lg border border-gray-200 p-3">
              <p className="flex items-center gap-2 font-medium"><FaLock aria-hidden="true" /> Password changes</p>
              <p className="mt-1 text-sm text-gray-500">Not available in this dashboard yet.</p>
            </div>
            <div className="rounded-lg border border-gray-200 p-3">
              <p className="flex items-center gap-2 font-medium"><FaShieldAlt aria-hidden="true" /> Two-factor authentication</p>
              <p className="mt-1 text-sm text-gray-500">Not available in this dashboard yet.</p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm" aria-labelledby="settings-notifications-title">
          <div className="mb-5 flex items-center gap-4">
            <span className="rounded-lg bg-gray-100 p-3 text-gray-800"><FaBell aria-hidden="true" /></span>
            <div>
              <h2 id="settings-notifications-title" className="font-semibold">Notifications</h2>
              <p className="text-sm text-gray-500">Current dashboard alerts</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-gray-600">
            Email, SMS, and marketing preferences are not configurable here. Realtime dashboard alerts are available on the Notifications page.
          </p>
        </section>
      </div>

      <section className="mt-8 rounded-xl border border-gray-300 bg-gray-50 p-6" aria-labelledby="settings-danger-title">
        <h2 id="settings-danger-title" className="font-semibold text-gray-900">Account removal</h2>
        <p className="mt-1 text-sm text-gray-600">Delete the provider account and its associated data.</p>
        <button
          type="button"
          onClick={handleDeleteAccount}
          className="mt-4 min-h-11 rounded-lg bg-gray-900 px-5 font-semibold text-white transition-colors hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
        >
          Delete account
        </button>
      </section>
    </div>
  );
}
