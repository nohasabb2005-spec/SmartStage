
/* SmartStage-Quartz-27 */

import { useState, useEffect } from "react"
import Header from "./components/Header"
import StageCard from "./components/StageCard"

import {
  getStages,
  getStageById,
  addStage,
  updateStage,
  deleteStage
} from "./services/stageService"

const initialForm = {
  titre: "",
  entreprise: "",
  ville: "",
  domaine: "",
  duree: "",
  description: ""
}

function App() {
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [ville, setVille] = useState("")
  const [selectedStage, setSelectedStage] = useState(null)

  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)

  // Charger les données depuis MySQL via NestJS
  async function loadStages() {
    try {
      setError("")
      const data = await getStages()
      setStages(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStages()
  }, [])

  // Consulter les détails
  async function showDetails(id) {
    try {
      const stage = await getStageById(id)
      setSelectedStage(stage)
    } catch (err) {
      setError(err.message)
    }
  }

  // Modifier les valeurs du formulaire
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Ajouter ou modifier
  async function handleSubmit(e) {
    e.preventDefault()

    try {
      if (editingId) {
        await updateStage(editingId, form)
      } else {
        await addStage(form)
      }

      setForm(initialForm)
      setEditingId(null)

      await loadStages()
    } catch (err) {
      setError(err.message)
    }
  }

  // Préparer la modification
  function editStage(stage) {
    setEditingId(stage.id)

    setForm({
      titre: stage.titre,
      entreprise: stage.entreprise,
      ville: stage.ville,
      domaine: stage.domaine,
      duree: stage.duree,
      description: stage.description
    })

    window.scrollTo(0, 0)
  }

  // Supprimer
  async function removeStage(id) {
    if (!window.confirm("Confirmer la suppression ?")) {
      return
    }

    try {
      await deleteStage(id)
      await loadStages()
      setSelectedStage(null)
    } catch (err) {
      setError(err.message)
    }
  }

  // Recherche et filtre
  const filteredStages = stages.filter(stage => {
    const matchSearch = stage.titre
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchVille =
      ville === "" || stage.ville === ville

    return matchSearch && matchVille
  })

  function resetFilters() {
    setSearch("")
    setVille("")
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(initialForm)
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

      <main className="max-w-6xl mx-auto p-6">

        {error && (
          <p className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {error}
          </p>
        )}

        {/* Formulaire */}
        <section className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-2xl font-bold mb-4">
            {editingId ? "Modifier une offre" : "Ajouter une offre"}
          </h2>

          <form onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-4">

            {Object.keys(form).map(field => (
              <div key={field}>
                <label className="block mb-1 font-medium">
                  {field}
                </label>

                {field === "description" ? (
                  <textarea
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    required
                    className="border p-3 rounded w-full"
                  />
                ) : (
                  <input
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    required
                    className="border p-3 rounded w-full"
                  />
                )}
              </div>
            ))}

            <div className="flex gap-3">
              <button className="bg-blue-600 text-white p-3 rounded">
                {editingId ? "Enregistrer" : "Ajouter"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-gray-500 text-white p-3 rounded"
                >
                  Annuler
                </button>
              )}
            </div>

          </form>
        </section>

        {/* Recherche */}
        <h2 className="text-2xl font-bold mb-4">
          Liste des offres
        </h2>

        <div className="flex flex-wrap gap-3 mb-5">

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par titre"
            className="p-3 border rounded flex-1"
          />

          <select
            value={ville}
            onChange={e => setVille(e.target.value)}
            className="p-3 border rounded"
          >
            <option value="">Toutes les villes</option>

            {[...new Set(stages.map(s => s.ville))].map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>

          <button
            onClick={resetFilters}
            className="bg-gray-700 text-white p-3 rounded"
          >
            Réinitialiser
          </button>

        </div>

        <p className="mb-4">
          Nombre de résultats : {filteredStages.length}
        </p>

        {loading && <p>Chargement...</p>}

        {!loading && filteredStages.length === 0 && (
          <p>Aucune offre trouvée.</p>
        )}

        {/* Cartes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {filteredStages.map(stage => (
            <div key={stage.id}>

              <StageCard
                stage={stage}
                onDetails={showDetails}
              />

              <div className="flex gap-2 mt-2">

                <button
                  onClick={() => editStage(stage)}
                  className="bg-yellow-500 text-white p-2 rounded"
                >
                  Modifier
                </button>

                <button
                  onClick={() => removeStage(stage.id)}
                  className="bg-red-600 text-white p-2 rounded"
                >
                  Supprimer
                </button>

              </div>
            </div>
          ))}

        </div>

        {/* Détails */}
        {selectedStage && (
          <section className="bg-white p-6 rounded-xl shadow mt-8">

            <h2 className="text-2xl font-bold">
              {selectedStage.titre}
            </h2>

            <p className="mt-3">
              {selectedStage.description}
            </p>

            <button
              onClick={() => setSelectedStage(null)}
              className="bg-gray-700 text-white p-2 rounded mt-4"
            >
              Fermer
            </button>

          </section>
        )}

      </main>
    </div>
  )
}

export default App
