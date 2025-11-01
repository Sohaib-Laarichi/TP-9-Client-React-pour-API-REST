"use client"

import { useState } from "react"
import axios from "axios"
import API_BASE_URL from "../config"

function CompteForm({ onAccountCreated }) {
    const [compte, setCompte] = useState({ solde: "", dateCreation: "", type: "" })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setCompte({ ...compte, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        console.log(compte)
        axios
            .post(`${API_BASE_URL}/comptes`, compte)
            .then((response) => {
                alert("Compte ajouté avec succès!")
                setCompte({ solde: "", dateCreation: "", type: "" })
                setLoading(false)
                if (onAccountCreated) {
                    onAccountCreated(response.data)
                }
            })
            .catch((error) => {
                console.error(error)
                alert("Erreur lors de l'ajout du compte")
                setLoading(false)
            })
    }

    return (
        <div className="w-full">
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Solde */}
                <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <i className="bi bi-cash-coin text-yellow-500 mr-2"></i>Balance (€)
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">€</span>
                        <input
                            type="number"
                            step="0.01"
                            name="solde"
                            className="w-full pl-10 pr-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-200 outline-none"
                            placeholder="0.00"
                            onChange={handleChange}
                            value={compte.solde}
                            required
                        />
                    </div>
                </div>

                {/* Date de création */}
                <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <i className="bi bi-calendar-event text-blue-500 mr-2"></i>Creation Date
                    </label>
                    <input
                        type="date"
                        name="dateCreation"
                        className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-200 outline-none"
                        onChange={handleChange}
                        value={compte.dateCreation}
                        required
                    />
                </div>

                {/* Type de compte */}
                <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <i className="bi bi-card-list text-green-500 mr-2"></i>Account Type
                    </label>
                    <select
                        name="type"
                        className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-200 outline-none appearance-none cursor-pointer"
                        onChange={handleChange}
                        value={compte.type}
                        required
                    >
                        <option value="">Select type...</option>
                        <option value="COURANT">💳 COURANT</option>
                        <option value="EPARGNE">💰 EPARGNE</option>
                    </select>
                    <i className="bi bi-chevron-down absolute right-4 top-12 text-gray-400 pointer-events-none"></i>
                </div>

                {/* Submit */}
                <div className="pt-2">
                    <button
                        type="submit"
                        className="w-full py-3.5 px-6 text-white font-semibold rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden"
                        disabled={loading}
                        style={{
                            background: loading 
                                ? "linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)"
                                : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        }}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center">
                                <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                                Adding Account...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center">
                                <i className="bi bi-check-circle mr-2"></i>
                                Add Account
                            </span>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );

}

export default CompteForm