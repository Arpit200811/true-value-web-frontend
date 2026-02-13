export const getImageUrl = (path) => {
    if (!path) return 'https://via.placeholder.com/300?text=No+Image';
    if (path.startsWith('http')) return path;
    return `http://localhost:5000/uploads/${path}`;
};
