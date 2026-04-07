import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface Submission {
    id?: number;
    timestamp: string;
    companyName: string;
    contactPerson: string;
    mobile: string;
    email: string;
    city: string;
    website: string;
    gst: string;
    selectedAwards: string[];
    transactionId: string;
    paymentProof: Blob | null;
    paymentProofName: string;
}

interface SubmissionDB extends DBSchema {
    submissions: {
        key: number;
        value: Submission;
    };
}

let dbPromise: Promise<IDBPDatabase<SubmissionDB>>;

const getDB = () => {
    if (!dbPromise) {
        dbPromise = openDB<SubmissionDB>('vibrant-india-awards', 1, {
            upgrade(db) {
                db.createObjectStore('submissions', { keyPath: 'id', autoIncrement: true });
            },
        });
    }
    return dbPromise;
};

export const saveSubmission = async (submission: Submission) => {
    const db = await getDB();
    return db.add('submissions', submission);
};

export const getAllSubmissions = async () => {
    const db = await getDB();
    return db.getAll('submissions');
};

export const clearSubmissions = async () => {
    const db = await getDB();
    const tx = db.transaction('submissions', 'readwrite');
    await tx.objectStore('submissions').clear();
    await tx.done;
};
