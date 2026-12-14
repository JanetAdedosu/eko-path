export type LearningFile = {
  id: string
  folderId: string
  name: string
  type: string
  size: number
  uploadedAt: string
  file: Blob
}

const DB_NAME = 'EkoPathDatabase'
const STORE_NAME = 'learningFiles'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)

    request.onupgradeneeded = () => {
      const db = request.result

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(
          STORE_NAME,
          { keyPath: 'id' }
        )

        store.createIndex(
          'folderId',
          'folderId',
          { unique: false }
        )
      }
    }

    request.onsuccess = () => resolve(request.result)

    request.onerror = () => reject(request.error)
  })
}

// Save an uploaded file.

export async function saveFile(
  folderId: string,
  file: File
): Promise<void> {

  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      'readwrite'
    )

    const store = transaction.objectStore(STORE_NAME)

    const learningFile: LearningFile = {
      id: crypto.randomUUID(),
      folderId,
      name: file.name,
      type: file.type,
      size: file.size,
      uploadedAt: new Date().toISOString(),
      file,
    }

    store.put(learningFile)

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onabort = () => {
      db.close()
      reject(transaction.error)
    }
  })
}

// Retrieve files belonging to one folder.

export async function getFiles(
  folderId: string
): Promise<LearningFile[]> {

  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      'readonly'
    )

    const store = transaction.objectStore(STORE_NAME)

    const request = store
      .index('folderId')
      .getAll(folderId)

    request.onsuccess = () => {
      resolve(request.result as LearningFile[])
    }

    request.onerror = () => reject(request.error)

    transaction.oncomplete = () => db.close()
    transaction.onabort = () => db.close()
  })
}

// Delete one uploaded file.

export async function deleteFile(
  id: string
): Promise<void> {

  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      'readwrite'
    )

    transaction.objectStore(STORE_NAME).delete(id)

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onabort = () => {
      db.close()
      reject(transaction.error)
    }
  })
}

// Delete all files belonging to a folder.

export async function deleteFolderFiles(
  folderId: string
): Promise<void> {

  const db = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      'readwrite'
    )

    const store = transaction.objectStore(STORE_NAME)

    const request = store
      .index('folderId')
      .openCursor(IDBKeyRange.only(folderId))

    request.onsuccess = () => {
      const cursor = request.result

      if (cursor) {
        cursor.delete()
        cursor.continue()
      }
    }

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onabort = () => {
      db.close()
      reject(transaction.error)
    }
  })
}