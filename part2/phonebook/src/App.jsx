import { useEffect, useState } from 'react'
import Filter from './Filter'
import Notification from './Notification'
import PersonForm from './PersonForm'
import Persons from './Persons'
import personsService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    personsService.getAll().then((initialPersons) => setPersons(initialPersons))
  }, [])

  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 5000)
  }

  const addPerson = (event) => {
    event.preventDefault()

    const existing = persons.find(
      (person) => person.name.toLowerCase() === newName.trim().toLowerCase()
    )

    if (existing) {
      const replace = window.confirm(
        `${existing.name} is already added to phonebook, replace the old number with a new one?`
      )

      if (replace) {
        const changedPerson = { ...existing, number: newNumber.trim() }

        personsService
          .update(existing.id, changedPerson)
          .then((returnedPerson) => {
            setPersons(
              persons.map((person) =>
                person.id === existing.id ? returnedPerson : person
              )
            )
            setNewName('')
            setNewNumber('')
            notify(`Changed ${returnedPerson.name}'s number`)
          })
          .catch(() => {
            setPersons(persons.filter((person) => person.id !== existing.id))
            notify(
              `Information of ${existing.name} has already been removed from server`,
              'error'
            )
          })
      }

      return
    }

    const personObject = { name: newName.trim(), number: newNumber.trim() }

    personsService.create(personObject).then((createdPerson) => {
      setPersons(persons.concat(createdPerson))
      setNewName('')
      setNewNumber('')
      notify(`Added ${createdPerson.name}`)
    })
  }

  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name}?`)) {
      return
    }

    personsService
      .remove(person.id)
      .then(() => {
        setPersons(persons.filter((p) => p.id !== person.id))
        notify(`Deleted ${person.name}`)
      })
      .catch(() => {
        setPersons(persons.filter((p) => p.id !== person.id))
        notify(
          `Information of ${person.name} has already been removed from server`,
          'error'
        )
      })
  }

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notification?.message} type={notification?.type} />

      <Filter value={filter} onChange={(event) => setFilter(event.target.value)} />

      <h3>add a new</h3>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        onNameChange={(event) => setNewName(event.target.value)}
        newNumber={newNumber}
        onNumberChange={(event) => setNewNumber(event.target.value)}
      />

      <h3>Numbers</h3>
      <Persons persons={personsToShow} onDelete={deletePerson} />
    </div>
  )
}

export default App
