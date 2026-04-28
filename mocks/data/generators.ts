// Mock data generators for testing

// Generate a unique ID
const generateId = () => `${Date.now()}-${Math.random().toString(36).substring(7)}`;

// Mock user generator
export const generateMockUser = (overrides?: Partial<any>) => ({
  id: generateId(),
  username: `user_${Math.random().toString(36).substring(7)}`,
  displayName: 'Test User',
  avatarUrl: 'https://i.pravatar.cc/150',
  bio: 'This is a test bio',
  isVerified: false,
  ...overrides,
});

// Mock post generator
export const generateMockPost = (overrides?: Partial<any>) => ({
  id: generateId(),
  content: 'This is a test post content',
  imageUrls: ['https://picsum.photos/800/600'],
  tags: ['test', 'demo'],
  author: generateMockUser(),
  likesCount: Math.floor(Math.random() * 100),
  commentsCount: Math.floor(Math.random() * 50),
  isLikedByCurrentUser: false,
  createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides,
});

// Mock comment generator
export const generateMockComment = (postId: string, overrides?: Partial<any>) => ({
  id: generateId(),
  postId,
  content: 'This is a test comment',
  author: generateMockUser(),
  parentCommentId: null,
  repliesCount: 0,
  likesCount: Math.floor(Math.random() * 20),
  isLikedByCurrentUser: false,
  createdAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides,
});

// Mock reaction generator
export const generateMockReaction = (postId: string, overrides?: Partial<any>) => ({
  id: generateId(),
  postId,
  user: generateMockUser(),
  reactionType: 'like' as const,
  createdAt: new Date().toISOString(),
  ...overrides,
});

// Pagination helper
export const generatePaginatedResponse = <T>(
  items: T[],
  page: number = 1,
  limit: number = 10,
) => {
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedItems = items.slice(start, end);

  return {
    data: paginatedItems,
    meta: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
      hasNextPage: end < items.length,
      hasPreviousPage: page > 1,
    },
  };
};
