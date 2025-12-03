import { ContentItem } from '../models/schemas';
import { contentStore } from '../data/contentStore';

export class ContentService {
  private content: ContentItem[];

  constructor(content: ContentItem[] = contentStore) {
    this.content = content;
  }

  getRandomJoke(): ContentItem | null {
    const jokes = this.content.filter(item => item.type === 'joke');
    if (jokes.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * jokes.length);
    return jokes[randomIndex];
  }

  getRandomCatchphrase(): ContentItem | null {
    const catchphrases = this.content.filter(item => item.type === 'catchphrase');
    if (catchphrases.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * catchphrases.length);
    return catchphrases[randomIndex];
  }

  getAllContent(): ContentItem[] {
    return this.content;
  }

  searchContent(query: string): ContentItem[] {
    const trimmedQuery = query.trim();
    if (trimmedQuery === '') {
      return this.content;
    }
    const lowerQuery = trimmedQuery.toLowerCase();
    return this.content.filter(item => 
      item.text.toLowerCase().includes(lowerQuery)
    );
  }

  getContentById(id: string): ContentItem | null {
    const item = this.content.find(item => item.id === id);
    return item || null;
  }
}
