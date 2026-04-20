export class Carousel {
  constructor(track) {
    this.track = track;
    this.index = 0;

    this.initSwipe();
  }

  update() {
    this.track.style.transform = `translateX(-${this.index * 100}%)`;
  }

  next() {
    if (this.index < this.track.children.length - 1) {
      this.index++;
      this.update();
    }
  }

  prev() {
    if (this.index > 0) {
      this.index--;
      this.update();
    }
  }

  initSwipe() {
    let startX = 0;

    this.track.addEventListener("touchstart", e => {
      startX = e.touches[0].clientX;
    });

    this.track.addEventListener("touchend", e => {
      let endX = e.changedTouches[0].clientX;

      if (startX - endX > 50) this.next();
      if (endX - startX > 50) this.prev();
    });
  }
}