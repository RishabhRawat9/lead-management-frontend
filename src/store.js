import { create } from "zustand";

const useStore = create((set) => ({
  tcpId: 1,
  setTcpId: (id) => set({ tcpId: id }),

  tcpCode: null,
  setTcpCode: (code) => set({ tcpCode: code }),
}));

export default useStore;
