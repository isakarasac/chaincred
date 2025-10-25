/**
 * Walrus Storage Integration
 * Upload files to Walrus decentralized storage
 */

const WALRUS_PUBLISHER_URL = "https://publisher.walrus-testnet.walrus.space";
const WALRUS_AGGREGATOR_URL = "https://aggregator.walrus-testnet.walrus.space";

export interface WalrusUploadResponse {
  blobId?: string;
  blobUrl?: string;
  error?: string;
}

/**
 * Upload a file to Walrus storage
 * @param file - File to upload
 * @returns WalrusUploadResponse with blobId and blobUrl
 */
export async function uploadToWalrus(
  file: File
): Promise<WalrusUploadResponse> {
  try {
    // Create form data
    const formData = new FormData();
    formData.append("file", file);

    // Upload to Walrus publisher
    const response = await fetch(`${WALRUS_PUBLISHER_URL}/v1/store`, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json();

    // Extract blob ID from response
    let blobId: string | undefined;

    if (data.newlyCreated?.blobObject?.blobId) {
      blobId = data.newlyCreated.blobObject.blobId;
    } else if (data.alreadyCertified?.blobId) {
      blobId = data.alreadyCertified.blobId;
    }

    if (!blobId) {
      throw new Error("Failed to get blob ID from response");
    }

    const blobUrl = `${WALRUS_AGGREGATOR_URL}/v1/${blobId}`;

    return {
      blobId,
      blobUrl,
    };
  } catch (error) {
    console.error("Walrus upload error:", error);
    return {
      error: error instanceof Error ? error.message : "Upload failed",
    };
  }
}

/**
 * Get the URL for a blob stored in Walrus
 * @param blobId - The blob ID
 * @returns Full URL to access the blob
 */
export function getWalrusUrl(blobId: string): string {
  return `${WALRUS_AGGREGATOR_URL}/v1/${blobId}`;
}

/**
 * Check if a Walrus blob exists
 * @param blobId - The blob ID to check
 * @returns True if blob exists
 */
export async function checkBlobExists(blobId: string): Promise<boolean> {
  try {
    const response = await fetch(getWalrusUrl(blobId), {
      method: "HEAD",
    });
    return response.ok;
  } catch (error) {
    return false;
  }
}

/**
 * Upload text content to Walrus
 * @param content - Text content to upload
 * @returns WalrusUploadResponse
 */
export async function uploadTextToWalrus(
  content: string
): Promise<WalrusUploadResponse> {
  const blob = new Blob([content], { type: "text/plain" });
  const file = new File([blob], "content.txt", { type: "text/plain" });
  return uploadToWalrus(file);
}

/**
 * Upload JSON data to Walrus
 * @param data - JSON data to upload
 * @returns WalrusUploadResponse
 */
export async function uploadJsonToWalrus(
  data: any
): Promise<WalrusUploadResponse> {
  const content = JSON.stringify(data);
  const blob = new Blob([content], { type: "application/json" });
  const file = new File([blob], "data.json", { type: "application/json" });
  return uploadToWalrus(file);
}

