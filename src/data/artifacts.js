import { supabase } from '../services/supabase';

import img1 from '../assets/img/1.jpg';
import img2 from '../assets/img/2.jpg';
import img3 from '../assets/img/3.jpg';
import img4 from '../assets/img/4.jpg';
import img5 from '../assets/img/5.jpg';
import img6 from '../assets/img/6.jpg';

const images = [img1, img2, img3, img4, img5, img6];

// Base details for all artifacts
const BASE_DETAILS = {
  material: "Original Gamari Wood",
  availability: "Contact for Availability (Hand-Crafted)",
  cta: "Book Now"
};

// Generate dummy data for 6 artifacts
export const artifactsData = [
  { id: 0, name: "Artifact 1: Tribal Face Mask", description: "A beautifully hand-carved piece representing ancient tribal motifs of the Deccan plateau.", theme: "Traditional Indian Heritage", ...BASE_DETAILS },
  { id: 1, name: "Artifact 2: Egyptian Princess", description: "Intricate depiction of ancient Egyptian era artifacts, symbolizing immortality and beauty.", theme: "Fusion Global Art", ...BASE_DETAILS },
  { id: 2, name: "Artifact 3: Ancient Tribal Chief", description: "Inspired by the ancient African tribal culture, a wooden carving of the face of elder tribals.", theme: "Fusion Global Art", ...BASE_DETAILS },
  { id: 3, name: "Artifact 4: Ganesha Relief", description: "The Remover of Obstacles, carved in low relief, perfect for an entryway.", theme: "Traditional Indian Heritage", ...BASE_DETAILS },
  { id: 4, name: "Artifact 5: Godess Mother", description: "The wish-fulfilling divine mother, a symbol of abundance and prosperity.", theme: "Traditional Indian Heritage", ...BASE_DETAILS },
  { id: 5, name: "Artifact 6: Mayan Tribal Chief", description: "A fluidic carving of a Tribal chieftain lord, inspired by ancient Mayan civilization sculptures.", theme: "Fusion Global Art", ...BASE_DETAILS },
];

// *** Hardcoded Constants for Pagination ***
// NOTE: artifactsData is now a function, not an array.
export const CARDS_PER_ROW_PC = 4;
export const ROWS_PER_PAGE_PC = 4;
export const ITEMS_PER_PAGE_PC = CARDS_PER_ROW_PC * ROWS_PER_PAGE_PC; // 16

export const CARDS_PER_ROW_MOBILE = 2;
export const ROWS_PER_PAGE_MOBILE = 4;
export const ITEMS_PER_PAGE_MOBILE = CARDS_PER_ROW_MOBILE * ROWS_PER_PAGE_MOBILE; // 8


/**
 * Fetches artifacts from the Supabase 'artifacts' table with pagination.
 * @param {number} page The current page number (1-indexed).
 * @param {number} itemsPerPage The number of items to return per page.
 * @returns {Array<Object> | null} Array of artifacts or null on error.
 */
export async function fetchArtifacts({ page, itemsPerPage }) {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = page * itemsPerPage - 1; // Supabase uses inclusive end index

  try {
    let { data: artifacts, error, count } = await supabase
      .from('artifacts')
      .select('*', { count: 'exact' }) // Request total count
      .order('id', { ascending: true })
      .range(startIndex, endIndex);

    if (error) {
      console.error("Supabase fetch error:", error);
      throw new Error(error.message);
    }

    // Return the fetched data and the total count
    return { data: artifacts, count };

  } catch (e) {
    console.error("Error fetching artifacts:", e);
    return { data: [], count: 0 };
  }
}