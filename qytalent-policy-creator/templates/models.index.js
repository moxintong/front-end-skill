import { init as initPerson } from '../basic/person.js'
import { init as initUnit } from '../basic/unit.js'

const form = {}

function init(data = {}) {
  const newForm = JSON.parse(JSON.stringify(form))

  return {
    ...newForm,
    ...initPerson(data),
    ...initUnit(data),
  }
}

export { init }
