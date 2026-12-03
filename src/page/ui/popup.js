import create from 'simple-els/min';

export default create(
  (_) => `<div @container>
    <div .topbar>
      <p>Save on Click</p>
      <div @close></div>
    </div>
    <p @text></p>
    <div @loading-container>
      <span @filename></span>
      <span @loading>Loading...</span>
      <p @count></p>
      /
      <p @total></p>
    </div>
  </div>`,
  {
    open: false,
    searches: [],
    container_style: (open) => ({ display: open ? "block" : "none" }),
    close_click: () => Store.closePopup(),
    onChange: (changes, { set }) => {
      if (changes > 0) {
        set(Store.getPopupData());

        Store.onChange(["searches", "popupOpen"], () => {
          set(Store.getPopupData());
        });
      }
    },
  },
  styles.toString(),
);