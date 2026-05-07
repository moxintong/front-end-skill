import { sanitizeRequestParams } from './sanitize-request-params.template'

export default {
  computed: {
    queryParams() {
      return sanitizeRequestParams(this.query, {
        emptyStringMode: 'remove',
        removeNull: true,
        arrayJoinFields: ['statusIn', 'typeIn'],
        numberFields: ['page', 'limit'],
      })
    },
    submitPayload() {
      return sanitizeRequestParams(this.form, {
        emptyStringMode: 'null',
        numberFields: ['amount'],
        booleanFields: ['enabled'],
      })
    },
  },
}

