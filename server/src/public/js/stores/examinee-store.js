// 수험생 전역 데이터 저장소
export const examineeStore = {
  data: [],
  set(data) {
    this.data = data;
    document.dispatchEvent(new CustomEvent('examinee:update', { detail: data }));
  },

  get() {
    return this.data;
  },
  
  removeById(userId) {
    this.data = this.data.filter(item => item.session_id !== session_id);
    this.set(this.data); // 변경사항 반영
  }
};
