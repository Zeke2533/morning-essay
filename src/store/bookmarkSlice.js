import { createSlice } from '@reduxjs/toolkit';

// 브라우저에 저장된 북마크가 있으면 불러오고, 없으면 빈 배열([])로 시작
const savedBookmarks = JSON.parse(localStorage.getItem('morning_essay_bookmarks')) || [];

const bookmarkSlice = createSlice({
  name: 'bookmarks',
  initialState: {
    items: savedBookmarks,
  },
  reducers: {
    toggleBookmark: (state, action) => {
      const post = action.payload;
      const exists = state.items.find((item) => item.id === post.id);

      if (exists) {
        state.items = state.items.filter((item) => item.id !== post.id);
      } else {
        state.items.push(post);
      }

      // 변경될 때마다 브라우저 localStorage에 자동 저장
      localStorage.setItem('morning_essay_bookmarks', JSON.stringify(state.items));
    },
  },
});

export const { toggleBookmark } = bookmarkSlice.actions;
export default bookmarkSlice.reducer;