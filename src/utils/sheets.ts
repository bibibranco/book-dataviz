import type { Book } from '../types/book';

const GOOGLE_SHEETS_ID = '1CwV3Ga29OnpqseL-vRbZicYbY_zyNDgDzNQtx-RVPxY';

interface GoogleSheetsResponse {
  table: {
    rows: Array<{
      c: Array<{ v: string | number | null } | null>;
    }>;
  };
}

function parseYear(value: string | number | null): number | null {
  if (!value) return null;
  const year = typeof value === 'string' ? parseInt(value, 10) : value;
  return isNaN(year) ? null : year;
}

export async function fetchBooksFromSheets(): Promise<Book[]> {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEETS_ID}/gviz/tq?tqx=out:json`;
    const response = await fetch(url);
    const text = await response.text();
    
    // Remove the prefix "google.visualization.Query.setResponse(" and suffix ");"
    const jsonText = text.match(/google\.visualization\.Query\.setResponse\((.*)\);$/s)?.[1];
    if (!jsonText) {
      throw new Error('Failed to parse Google Sheets response');
    }
    
    const data: GoogleSheetsResponse = JSON.parse(jsonText);
    const rows = data.table.rows;
    
    if (rows.length === 0) {
      return [];
    }
    
    // Skip the header row (first row)
    const dataRows = rows.slice(1);
    
    const books: Book[] = dataRows
      .map((row) => {
        const cells = row.c || [];
        if (cells.length < 10) {
          return null;
        }
        
        const getCellValue = (index: number): string => {
          const cell = cells[index];
          return cell?.v?.toString().trim() || '';
        };
        
        const book: Book = {
          title: getCellValue(0),
          author: getCellValue(1),
          firstPublication: parseYear(getCellValue(2)),
          authorCountry: getCellValue(3),
          status: getCellValue(4),
          yearRead: parseYear(getCellValue(5)),
          category: getCellValue(6),
          language: getCellValue(7),
          observation: getCellValue(8),
          culturalSetting: getCellValue(9),
        };
        
        // Only include books with at least a title
        return book.title ? book : null;
      })
      .filter((book): book is Book => book !== null);
    
    return books;
  } catch (error) {
    console.error('Error fetching books from Google Sheets:', error);
    throw error;
  }
}

