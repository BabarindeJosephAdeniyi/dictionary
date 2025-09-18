import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import "./dictionary.css"

const Dictionary = () => {
  const [words, setWords] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")



  const fetchDictionary = async () => {
    if(!words) return
    setError('')
    setResults(null)
    setLoading(true)

    try {
      const response = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${words}`)
      const data = response.data[0]
      console.log(data)

      const wordData = {
        phonetic:data?.phonetic,
        audio: data.phonetics[0]?.audio,
        meaning: data.meanings.map((meaning) => ({
        partOfSpeech:meaning.partOfSpeech,
        definitions:meaning.definitions.map((def) => ({
          definition: def.definition,
          synonym: def.synonyms || [],
          antonyms: def.antonyms || []
        }))
       }))
      }

      setResults(wordData)
      
    } catch (error) {
      setError("Not found")
      console.log(error)
      
    } finally {
      setLoading(false)
    }
    
  }

  useEffect(() => {
    if(!words) return
    fetchDictionary()
  }, [])

const handleClick = (e) => {
  e.preventDefault()
  if(!words) return
  setError("")
  fetchDictionary()
}


  return (

    <div>
      <h1 className='title'>Word <span className='accent'>Explorer</span></h1>
      <form action="">
        <input type="search" name="" value={words} onChange={(e) => setWords(e.target.value)} placeholder='Search your word here...' id="" />
         <button type="submit" onClick={handleClick} disabled={loading}>
    {loading ? "Loading..." : "Search Now"}
  </button>
      </form>
      { error && <p style={{color:"red", textAlign:"center", marginTop:"30px", fontWeight:"bold"}}>{error}</p>}

      <div>
        {
          results && (<div className='results'>
            <p><b>{results.phonetic}</b></p>


          {     
            results.audio &&
             <audio controls key={results.audio}>
              <source src={results.audio} type="audio/mp3" />
              Your browser does not support the audio element.
             </audio>
          }

          { results.meaning.map((mean, i) => (
            <div key={i} style={{marginTop:"15px"}}>
              <p><b>{mean.partOfSpeech}</b></p>
              { mean.definitions.map((def, j) => (
                <div key={j} style={{marginLeft:"15px"}}>
                  <p> {def.definition}</p>
                  { def.synonym.length > 0 && (
                    <p><b>Synonyms:</b> {def.synonym.join(", ")}</p>
                  )}
                  { def.antonyms.length > 0 && (
                    <p><b>Antonyms:</b> {def.antonyms.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>
          ))}


          </div>
        )}
      </div>
    </div>
  )
}

export default Dictionary
