import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const storageService = {
  async uploadPhoto(file: File, bucket: 'crop-photos' | 'damage-evidence', userId: string): Promise<string> {
    const fileName = `${userId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;

    if (!isSupabaseConfigured()) {
      // In offline/demo mode, convert to persistent local base64/blob URL
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    }

    const { data, error } = await supabase.storage.from(bucket).upload(fileName, file, {
      contentType: file.type || 'image/jpeg',
      upsert: true,
    });

    if (error) {
      console.warn('Storage upload error, falling back to data URL:', error.message);
      return URL.createObjectURL(file);
    }

    // Get signed URL (valid for 1 year) or path
    const { data: signedData } = await supabase.storage.from(bucket).createSignedUrl(data.path, 60 * 60 * 24 * 365);
    return signedData?.signedUrl || data.path;
  },
};
