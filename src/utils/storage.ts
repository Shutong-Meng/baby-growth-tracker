import type { Baby, GrowthRecord } from '../types'

const BABY_KEY = 'baby_tracker_baby'
const RECORDS_KEY = 'baby_tracker_records'

export const storage = {
  getBaby(): Baby | null {
    const data = localStorage.getItem(BABY_KEY)
    return data ? JSON.parse(data) : null
  },
  setBaby(baby: Baby) {
    localStorage.setItem(BABY_KEY, JSON.stringify(baby))
  },

  getRecords(): GrowthRecord[] {
    const data = localStorage.getItem(RECORDS_KEY)
    return data ? JSON.parse(data) : []
  },
  addRecord(record: GrowthRecord) {
    const records = this.getRecords()
    records.push(record)
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
  },
  updateRecord(record: GrowthRecord) {
    const records = this.getRecords()
    const index = records.findIndex(r => r.id === record.id)
    if (index >= 0) {
      records[index] = record
      localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
    }
  },
  deleteRecord(id: string) {
    const records = this.getRecords().filter(r => r.id !== id)
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
  },

  getBabyAge(baby: Baby): number {
    const birth = new Date(baby.birthDate)
    const now = new Date()
    const months = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth())
    return months
  },
}