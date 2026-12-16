
/* SmartStage-Quartz-27 */

function StageCard({ stage, onDetails }) {
  return (
    <div className="bg-white shadow rounded-xl p-5 border">

      <h2 className="text-xl font-bold text-blue-700">
        {stage.titre}
      </h2>

      <p><strong>Entreprise :</strong> {stage.entreprise}</p>
      <p><strong>Ville :</strong> {stage.ville}</p>
      <p><strong>Domaine :</strong> {stage.domaine}</p>
      <p><strong>Durée :</strong> {stage.duree}</p>

      <button
        onClick={() => onDetails(stage.id)}
        className="bg-blue-600 text-white px-4 py-2 mt-4 rounded"
      >
        Voir détails
      </button>

    </div>
  )
}

export default StageCard
