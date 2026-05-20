import { useState } from "react";

export default function AivoaCRMUI() {

  const [message, setMessage] = useState("");
  const [aiResponse, setAiResponse] = useState("");

  const [hcpName, setHcpName] = useState("");
  const [followup, setFollowup] = useState("");
  const [topics, setTopics] = useState("");
  const [outcomes, setOutcomes] = useState("");
  const [materials, setMaterials] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentiment, setSentiment] = useState("");
  const [interactionType, setInteractionType] = useState("");
  const [interactionId, setInteractionId] = useState(null);

  const handleLogInteraction = async () => {

    if (!message) {
      alert("Please enter interaction");
      return;
    }

    setLoading(true);

     try {

  let response;

  if (interactionId) {

    response = await fetch(
      "http://127.0.0.1:8000/edit-interaction",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          interaction_id: interactionId,
          updated_notes: message,
        }),
      }
    );

  } else {

    response = await fetch(
      "http://127.0.0.1:8000/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message,
        }),
      }
    );
  }

  const data = await response.json();

  if (data.id) {
    setInteractionId(data.id);
  }

  setAiResponse(
    data.summary || data.updated_summary
  );

  setHcpName(data.doctor_name || "");
  setInteractionType(data.interaction_type || "");
  setFollowup(data.follow_up || "");

  setTopics(data.topics_discussed || "");
  setOutcomes(data.outcomes || "");
  setMaterials(data.materials_shared || "");
  setSentiment(data.sentiment || "");
  setDate(data.date || "");
  setTime(data.time || "");

  setMessage("");

  setLoading(false);

} catch (error) {

  console.log(error);

  alert("Backend connection failed");

  setLoading(false);
}
  }
  return (
    <div className="min-h-screen bg-[#f5f6f8] p-6 font-sans">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-bold text-center text-[#1e293b] mb-10">
          Log HCP Interaction
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT PANEL */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border p-8">

            <h2 className="text-2xl font-semibold text-center mb-8 text-[#334155]">
              Interaction Details
            </h2>

            {/* HCP + Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

              <div>
                <label className="text-sm font-medium text-gray-600">
                  HCP Name
                </label>

                <input
                  type="text"
                  value={hcpName}
                  onChange={(e) => setHcpName(e.target.value)}
                  placeholder="Search or select HCP..."
                  className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Interaction Type
                </label>

                 <select
                   value={interactionType}
                   onChange={(e) => setInteractionType(e.target.value)}
                   className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
                 >
                  <option>Meeting</option>
                  <option>Call</option>
                  <option>Email</option>
                  <option>Conference</option>
                </select>
              </div>

            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Date
                </label>

                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="Date"
                  className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">
                  Time
                </label>

                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="Time"
                  className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
                />
              </div>

            </div>

            {/* Attendees */}
            <div className="mb-5">

              <label className="text-sm font-medium text-gray-600">
                Attendees
              </label>

              <input
                type="text"
                placeholder="Enter attendees..."
                className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
              />

            </div>

            {/* Topics */}
            <div className="mb-5">

              <label className="text-sm font-medium text-gray-600">
                Topics Discussed
              </label>

              <textarea
                rows={5}
                value={topics}
                onChange={(e) => setTopics(e.target.value)}
                placeholder="Enter discussion points..."
                className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
              />

            </div>

            {/* Materials */}
            <div className="mb-5">

              <label className="text-sm font-medium text-gray-600">
                Materials Shared
              </label>

              <input
                type="text"
                value={materials}
                onChange={(e) => setMaterials(e.target.value)}
                placeholder="Brochures, PDFs, Clinical Data..."
                className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
              />

            </div>

            {/* Samples */}
            <div className="mb-5">

              <label className="text-sm font-medium text-gray-600">
                Samples Distributed
              </label>

              <input
                type="text"
                placeholder="Enter sample details..."
                className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
              />

            </div>

            {/* Sentiment */}
            <div className="mb-5">

              <label className="text-sm font-medium text-gray-600 block mb-3">
                Observed HCP Sentiment
              </label>

              <div className="flex gap-6">

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={sentiment === "Positive"}
                    readOnly
                  />
                  Positive
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={sentiment === "Neutral"}
                    readOnly
                  />
                  Neutral
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={sentiment === "Negative"}
                    readOnly
                  />
                  Negative
                </label>

              </div>

            </div>

            {/* Outcomes */}
            <div className="mb-5">

              <label className="text-sm font-medium text-gray-600">
                Outcomes
              </label>

              <textarea
                rows={3}
                value={outcomes}
                onChange={(e) => setOutcomes(e.target.value)}
                placeholder="Key outcomes or agreements..."
                className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
              />

            </div>

            {/* Followup */}
            <div className="mb-8">

              <label className="text-sm font-medium text-gray-600">
                Follow-up Actions
              </label>

              <textarea
                rows={3}
                value={followup}
                onChange={(e) => setFollowup(e.target.value)}
                placeholder="Enter next steps or tasks..."
                className="w-full mt-2 border rounded-2xl px-4 py-3 outline-none"
              />

            </div>

            {/* AI Suggestions */}
            <div className="bg-[#eef4ff] border rounded-3xl p-6">

              <h3 className="text-xl font-semibold text-[#2563eb] mb-4">
                AI Suggested Follow-ups
              </h3>

              <ul className="space-y-3 text-gray-700">

                <li>• Schedule follow-up meeting in 2 weeks</li>
                <li>• Send NeuroX product brochure PDF</li>
                <li>• Deliver additional product samples</li>
                <li>• Add doctor to advisory event invite list</li>

              </ul>

            </div>

          </div>

          {/* RIGHT PANEL */}
          <div className="bg-white rounded-3xl shadow-sm border p-6 flex flex-col h-[950px]">

            <div className="border-b pb-5 mb-5">

              <h2 className="text-2xl font-semibold text-[#1e293b]">
                AI Assistant
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Log interaction via chat
              </p>

            </div>

            {/* CHAT AREA */}
            <div className="flex-1 overflow-y-auto">

              {!aiResponse && (

                <div className="bg-gray-100 rounded-2xl p-4 text-sm text-gray-600">
                  Log interaction details here.
                  <br />
                  Example:
                  <br />
                  “Met Dr Sharma. Discussed NeuroX efficacy. Doctor interested in additional samples.”
                </div>

              )}

              {aiResponse && (

                <div className="bg-green-100 rounded-2xl p-5 text-sm text-gray-800 whitespace-pre-wrap">
                  <p className="leading-7">
                    {aiResponse || "AI-generated interaction summary will appear here..."}
                  </p>
                </div>

              )}

            </div>

            {/* INPUT */}
            <div className="mt-5 flex gap-3">

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe interaction..."
                className="flex-1 border rounded-2xl px-4 py-3 outline-none"
              />

              <button
                onClick={handleLogInteraction}
                className="bg-[#1e293b] hover:bg-[#0f172a] text-white px-7 py-3 rounded-2xl"
              >
                {loading ? "Processing..." : "Log"}
              </button>

            </div>

          </div>

        </div>

      </div>
                <div className="text-center text-sm text-gray-500 mt-8">
                AI-First CRM HCP Module • Powered by LangGraph + Groq LLM
              </div>
    </div>
  );
}