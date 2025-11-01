"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import API_BASE_URL from "../config"

export default function CompteList({ refreshTrigger, newAccount }) {
    const [comptes, setComptes] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchId, setSearchId] = useState("")
    const [filteredComptes, setFilteredComptes] = useState([])
    const [editingCompte, setEditingCompte] = useState(null)
    const [showModal, setShowModal] = useState(false)

    // Fetch all comptes
    const fetchComptes = async () => {
        setLoading(true)
        try {
            const response = await axios.get(`${API_BASE_URL}/comptes`)
            const data = Array.isArray(response.data) ? response.data : [response.data]
            setComptes(data)
            setFilteredComptes(data)
        } catch (error) {
            console.error("Error fetching comptes:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (newAccount) {
            setComptes((prev) => [newAccount, ...prev])
            setFilteredComptes((prev) => [newAccount, ...prev])
        }
    }, [newAccount])

    const handleSearchChange = (e) => {
        const value = e.target.value
        setSearchId(value)

        if (!value.trim()) {
            setFilteredComptes(comptes)
            return
        }

        const filtered = comptes.filter((compte) =>
            compte.id?.toString().includes(value)
        )
        setFilteredComptes(filtered)
    }

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this account?")) return
        try {
            await axios.delete(`${API_BASE_URL}/comptes/${id}`)
            setComptes((prev) => prev.filter((c) => c.id !== id))
            setFilteredComptes((prev) => prev.filter((c) => c.id !== id))
            alert("Account deleted successfully")
        } catch (error) {
            console.error("Error deleting compte:", error)
            alert("Error deleting account")
        }
    }

    const handleEditClick = (compte) => {
        setEditingCompte(compte)
        setShowModal(true)
    }

    const handleClearSearch = () => {
        setSearchId("")
        setFilteredComptes(comptes)
    }

    useEffect(() => {
        fetchComptes()
    }, [refreshTrigger])

    return (
        <div className="w-full">
            {/* Search Section */}
            <div className="mb-6">
                <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex-grow">
                        <div className="relative">
                            <i className="bi bi-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                            <input
                                type="text"
                                className="w-full pl-12 pr-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all duration-200 outline-none"
                                placeholder="Search by Account ID..."
                                value={searchId}
                                onChange={handleSearchChange}
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {searchId && (
                            <button
                                type="button"
                                className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl transition-all duration-200"
                                onClick={handleClearSearch}
                            >
                                <i className="bi bi-x-circle mr-1"></i> Clear
                            </button>
                        )}
                        <div className="px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl shadow-md">
                            {filteredComptes.length} {filteredComptes.length === 1 ? 'Account' : 'Accounts'}
                        </div>
                    </div>
                </div>
            </div>

                    {/* Loading / Empty / Table */}
                    {loading ? (
                        <div className="flex justify-center items-center py-12">
                            <div className="relative">
                                <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                            </div>
                        </div>
                    ) : !filteredComptes.length ? (
                        <div className="text-center py-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border-2 border-dashed border-blue-200">
                            <i className="bi bi-inbox text-6xl text-gray-400 mb-4"></i>
                            <p className="text-gray-600 font-semibold">No accounts found</p>
                            <p className="text-gray-400 text-sm">Try adjusting your search or create a new account</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto rounded-2xl border-2 border-gray-100">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                                        <th className="px-6 py-4 text-left font-semibold">ID</th>
                                        <th className="px-6 py-4 text-left font-semibold">Balance</th>
                                        <th className="px-6 py-4 text-left font-semibold">Creation Date</th>
                                        <th className="px-6 py-4 text-left font-semibold">Type</th>
                                        <th className="px-6 py-4 text-center font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {filteredComptes.map((compte, index) => (
                                        <tr 
                                            key={compte.id} 
                                            className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 transition-all duration-200"
                                            style={{ animationDelay: `${index * 0.1}s` }}
                                        >
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 text-white font-bold rounded-lg shadow-md">
                                                    {compte.id}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-green-600 font-bold text-lg">
                                                    €{compte.solde?.toFixed(2) || "0.00"}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">
                                                <i className="bi bi-calendar3 mr-2 text-blue-500"></i>
                                                {compte.dateCreation}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-block px-4 py-2 rounded-full font-semibold text-sm ${
                                                    compte.type === 'EPARGNE' 
                                                        ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white' 
                                                        : 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white'
                                                }`}>
                                                    {compte.type === 'EPARGNE' ? '💰' : '💳'} {compte.type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                                                        onClick={() => handleEditClick(compte)}
                                                    >
                                                        <i className="bi bi-pencil-square"></i>
                                                    </button>
                                                    <button
                                                        className="px-4 py-2 bg-gradient-to-r from-red-400 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                                                        onClick={() => handleDelete(compte.id)}
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

            {/* Modal */}
            {showModal && editingCompte && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full mx-4 transform transition-all" onClick={(e) => e.stopPropagation()}>
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-4 rounded-t-3xl flex items-center justify-between">
                            <h5 className="text-xl font-bold flex items-center">
                                <i className="bi bi-pencil-square mr-2"></i>
                                Edit Account
                            </h5>
                            <button
                                type="button"
                                className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                                onClick={() => setShowModal(false)}
                            >
                                <i className="bi bi-x-lg text-xl"></i>
                            </button>
                        </div>
                        <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
                            <EditCompteForm
                                compte={editingCompte}
                                onSuccess={() => {
                                    setEditingCompte(null);
                                    setShowModal(false);
                                    fetchComptes();
                                }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

}

function EditCompteForm({ compte, onSuccess }) {
    const [formData, setFormData] = useState({
        solde: Number(compte.solde).toFixed(2) || "",
        dateCreation: compte.dateCreation || "",
        type: compte.type || "",
    })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        console.log(formData)
        axios
            .put(`${API_BASE_URL}/comptes/${compte.id}`, formData)
            .then((res) => {
                alert("Account updated successfully")
                setLoading(false)
                onSuccess(res.data)
            })
            .catch((error) => {
                console.error("Error updating compte:", error)
                alert("Error updating account")
                setLoading(false)
            })
    }


    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Balance */}
            <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="bi bi-cash-coin text-yellow-500 mr-2"></i>Balance
                </label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">€</span>
                    <input
                        type="number"
                        step="0.01"
                        className="w-full pl-10 pr-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl focus:border-yellow-500 focus:ring-4 focus:ring-yellow-200 transition-all duration-200 outline-none"
                        name="solde"
                        value={formData.solde}
                        onChange={handleChange}
                        placeholder="Enter account balance..."
                        required
                    />
                </div>
            </div>

            {/* Creation Date */}
            <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="bi bi-calendar-event text-blue-500 mr-2"></i>Creation Date
                </label>
                <input
                    type="date"
                    className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl focus:border-yellow-500 focus:ring-4 focus:ring-yellow-200 transition-all duration-200 outline-none"
                    name="dateCreation"
                    value={formData.dateCreation}
                    onChange={handleChange}
                    required
                />
            </div>

            {/* Type */}
            <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <i className="bi bi-card-list text-green-500 mr-2"></i>Account Type
                </label>
                <select
                    className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl focus:border-yellow-500 focus:ring-4 focus:ring-yellow-200 transition-all duration-200 outline-none appearance-none cursor-pointer"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Type</option>
                    <option value="COURANT">💳 COURANT</option>
                    <option value="EPARGNE">💰 EPARGNE</option>
                </select>
                <i className="bi bi-chevron-down absolute right-4 top-12 text-gray-400 pointer-events-none"></i>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
                <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-white font-semibold rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    style={{
                        background: loading 
                            ? "linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)"
                            : "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
                    }}
                    disabled={loading}
                >
                    {loading ? (
                        <span className="flex items-center justify-center">
                            <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                            Updating...
                        </span>
                    ) : (
                        <span className="flex items-center justify-center">
                            <i className="bi bi-check2-circle mr-2"></i>
                            Update Account
                        </span>
                    )}
                </button>
            </div>
        </form>
    );

}