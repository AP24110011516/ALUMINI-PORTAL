import express from 'express'
import multer from 'multer'
import csvtojson from 'csvtojson'
import fs from 'fs'
import moment from 'moment'
import mongoose from 'mongoose'
import Student from '../database/studentSchema.js'
import XLSX from 'xlsx'

const upload = multer({ dest: 'uploads/' })

const router = express.Router()

// Map CSV mapping
const headerMapping = {
  'Sl.No': 'slNo',
  'Year of Graduation': 'batch',
  'ID Number': 'collegeId',
  Name: 'name',
  'Personal Email ID': 'personalEmailId',
  Program: 'program',
  Branch: 'branch',
  School: 'school',
  'Student Official Email': 'collegeEmailId',
  Gender: 'gender',
  'Date of Birth': 'dob',
  'Student Mobile Number': 'mobileNumber',
  'Updated Mobile Number': 'updatedMobileNumber',
  CGPA: 'cgpa',
  Salary: 'salary',
  'Placement Companie Details/Job Location': 'placementCompanyDetails',
  'Higher /University Name': 'higherStudies',
  LinkedIn: 'linkedinUrl',
  'Present status': 'presentStatus',
  'Company Name': 'companyName',
  Desgination: 'designation',
  'Present Location': 'presentLocation',
  'Present Masters/Job/StartUp': 'presentMastersJobStartup',
  'Alumni Portal Registered': 'alumniPortalRegistered',
  Remarks: 'remarks',
}

// Upload CSV API

// Upload CSV or XLSX API
router.post('/upload-csv', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' })
  }

  const filePath = req.file.path
  const fileExt = req.file.originalname.split('.').pop().toLowerCase()

  try {
    let jsonArray = []
    if (fileExt === 'csv') {
      // Convert CSV file to JSON
      jsonArray = await csvtojson().fromFile(filePath)
    } else if (fileExt === 'xlsx') {
      // Convert XLSX file to JSON
      const workbook = XLSX.readFile(filePath)
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]
      jsonArray = XLSX.utils.sheet_to_json(sheet, { defval: '' })
    } else {
      return res.status(400).json({ message: 'Unsupported file format. Please upload a CSV or XLSX file.' })
    }

    if (jsonArray.length > 0) {
      console.log('Headers:', Object.keys(jsonArray[0]))
    } else {
      console.warn('File is empty or could not be parsed.')
    }

    for (const row of jsonArray) {
      const mappedRow = {}
      for (const key in row) {
        const mappedKey = headerMapping[key.trim()]
        if (mappedKey) {
          mappedRow[mappedKey] = typeof row[key] === 'string' ? row[key].trim() : row[key]
        }
      }

      // Convert string values to correct types
      if (mappedRow['cgpa']) mappedRow['cgpa'] = parseFloat(mappedRow['cgpa'])
      if (mappedRow['salary']) {
        const parsedSalary = parseInt(mappedRow['salary'])
        mappedRow['salary'] = isNaN(parsedSalary) ? null : parsedSalary
      }

      // Parse and validate the date
      if (mappedRow['dob']) {
        const parsedDate = moment(mappedRow['dob'], ['DD-MMM-YY', 'DD-MM-YYYY', 'YYYY-MM-DD'], true)
        if (parsedDate.isValid()) {
          mappedRow['dob'] = parsedDate.toDate()
        } else {
          console.warn(`Invalid date for record: ${mappedRow['name']}. Setting dob to null.`)
          mappedRow['dob'] = null
        }
      }

      if (typeof mappedRow['alumniPortalRegistered'] === 'string') {
        const value = mappedRow['alumniPortalRegistered'].trim().toLowerCase()
        if (value === 'yes') {
          mappedRow['alumniPortalRegistered'] = true
        } else if (value === 'no') {
          mappedRow['alumniPortalRegistered'] = false
        } else {
          mappedRow['alumniPortalRegistered'] = false
        }
      } else {
        mappedRow['alumniPortalRegistered'] = false
      }

      // Debug: print the mapped row before DB operation
      console.log('Mapped Row:', mappedRow)

      const { collegeId, ...rest } = mappedRow

      // Check if a student with the same collegeId exists
      const existingStudent = await Student.findOne({ collegeId })

      if (existingStudent) {
        // Update the existing student if there's a difference
        await Student.updateOne({ collegeId }, { $set: { ...rest } })
      } else {
        // Insert a new student
        const newStudent = new Student({
          collegeId,
          ...rest,
        })
        await newStudent.save()
      }
    }

    res.status(200).json({ message: `${fileExt.toUpperCase()} file processed successfully` })
  } catch (error) {
    console.error('Error processing file:', error)
    res.status(500).json({ message: 'Error processing file', error: error.message || error })
  } finally {
    fs.unlinkSync(filePath)
  }
})

export default router
