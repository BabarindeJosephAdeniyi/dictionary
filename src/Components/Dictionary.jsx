import React, { useEffect, useState } from "react"
import axios from "axios"
import "./dictionary.css"

const Dictionary = () => {
  const [words, setWords] = useState("")
  const [results, setResults] = useState(null)

  const fetchDictionary = async () => {
    const response = await axios.get(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${words}`
    )
    const data = response.data[0]

    const meaning = data.meanings[0]
    const definitions = meaning.definitions

    const wordData = {
      definition1: definitions[0]?.definition,
      definition2: definitions[1]?.definition,
      phonetic: data.phonetic,
      audio: data.phonetics[0]?.audio,
      synonyms: definitions[0]?.synonyms || [],
      partOfSpeech: meaning.partOfSpeech,
    }

    setResults(wordData)

    console.log(wordData)
  }

  useEffect(() => {
    fetchDictionary()
  }, [])

  return (
    <section>
       <div className="dictionary">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          fetchDictionary()
        }}
      >
        <input
          type="text"
          value={words}
          placeholder="Search for a word..."
          onChange={(e) => setWords(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {results && (
        <div className="results">
          <p><b>Definition 1:</b> {results.definition1}</p>
          <p><b>Definition 2:</b> {results.definition2}</p>
          <p><b>Phonetic:</b> {results.phonetic}</p>
          <p><b>Part of Speech:</b> {results.partOfSpeech}</p>

          {results.audio && (
            <audio controls>
              <source src={results.audio} type="audio/mp3" />
              Your browser does not support the audio element.
            </audio>
          )}

          <p><b>Synonyms:</b> {results.synonyms.join(", ")}</p>
        </div>
      )}
    </div>
    </section>
   
  )
}

export default Dictionary
