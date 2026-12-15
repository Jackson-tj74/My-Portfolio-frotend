import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaArchive, FaCheck, FaSearch, FaTrash } from "react-icons/fa";
import { APIsRequestService } from "../../Services/APIsRequestService";

const ContactsTable = ({ onChanged }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchMessages = useCallback(async (query = "") => {
    try {
      const response = await APIsRequestService.GetMessagesAPI(query ? { search: query } : {});
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setMessages(data.data || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMessages(""); }, [fetchMessages]);

  const handleDelete = async (messageId) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      const response = await APIsRequestService.DeleteMessageAPI(messageId);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      toast.success(data.message);
      setMessages((current) => current.filter((msg) => msg._id !== messageId));
      onChanged?.();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await APIsRequestService.UpdateMessageStatusAPI(id, status);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setMessages((current) => current.map((msg) => msg._id === id ? data.data : msg));
      onChanged?.();
    } catch (error) { toast.error(error.message); }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800">Contact Messages</h2>
          <p className="mt-0.5 text-sm text-gray-400">Review and organize incoming requests.</p>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); fetchMessages(); }}
          className="flex items-center gap-2"
        >
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 focus-within:ring-2 focus-within:ring-green-400/30 focus-within:bg-white transition-all">
            <FaSearch className="text-gray-400 text-xs" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search messages..."
              className="w-40 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
            />
          </div>
          <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700 transition-colors">
            Search
          </button>
        </form>
      </div>

      {/* Body */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
        </div>
      ) : messages.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-gray-400 font-medium">No messages found.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-5 py-3 text-left text-xs font-extrabold uppercase tracking-wider text-gray-400">Sender</th>
                <th className="px-5 py-3 text-left text-xs font-extrabold uppercase tracking-wider text-gray-400">Subject</th>
                <th className="px-5 py-3 text-left text-xs font-extrabold uppercase tracking-wider text-gray-400">Status</th>
                <th className="px-5 py-3 text-right text-xs font-extrabold uppercase tracking-wider text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {messages.map((msg) => (
                <tr key={msg._id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-gray-800 text-sm">{msg.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{msg.email}</div>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600 font-medium">{msg.service}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                      msg.status === "unread"   ? "bg-amber-50 text-amber-600 border-amber-200" :
                      msg.status === "archived" ? "bg-gray-50 text-gray-400 border-gray-200" :
                                                  "bg-green-50 text-green-600 border-green-200"
                    }`}>
                      {msg.status || "unread"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        title="Mark as read"
                        onClick={() => updateStatus(msg._id, "read")}
                        className="rounded-lg p-2 text-green-600 hover:bg-green-50 transition-colors"
                      >
                        <FaCheck size={12} />
                      </button>
                      <button
                        title="Archive"
                        onClick={() => updateStatus(msg._id, "archived")}
                        className="rounded-lg p-2 text-amber-500 hover:bg-amber-50 transition-colors"
                      >
                        <FaArchive size={12} />
                      </button>
                      <button
                        title="Delete"
                        onClick={() => handleDelete(msg._id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ContactsTable;
