
/* SmartStage-Quartz-27 */

const API_URL = "http://localhost:3000/stages"

// Récupérer toutes les offres
export async function getStages() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error("Erreur de récupération")
  }

  return response.json()
}

// Récupérer une offre par ID
export async function getStageById(id) {
  const response = await fetch(`${API_URL}/${id}`)

  if (!response.ok) {
    throw new Error("Stage introuvable")
  }

  return response.json()
}

// Ajouter une offre
export async function addStage(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    throw new Error("Erreur d'ajout")
  }

  return response.json()
}

// Modifier une offre
export async function updateStage(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    throw new Error("Erreur de modification")
  }

  return response.json()
}

// Supprimer une offre
export async function deleteStage(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })

  if (!response.ok) {
    throw new Error("Erreur de suppression")
  }

  return response.json()
}
