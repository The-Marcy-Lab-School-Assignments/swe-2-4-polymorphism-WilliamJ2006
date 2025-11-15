# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('circle');
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super('square');
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1

This code demonstrates **polymorphism** because it repedately uses the same interface to provide different results. When using `getArea()`, it refers to the **prototype chain** of the **instance** to find the **method**. Because each instance in the array is made from either the `Circle` or `Square` **subclasses**, `getArea()` will refer to their respective class prototypes to find the `getArea()` method. 
---

## Prompt 2

Look at this code:

```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() { 
    return `Playing media: ${this.title}`; 
  }
}

class Song {
  constructor(title, artist) {
    this.title = title;
    this.artist = artist;
  }
  playSong() {
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast {
  constructor(title, host) {
    this.title = title;
    this.host = host;
  }
  playPodcast() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3")
];

playlist.forEach(item => {
  if (item instanceof Song) {
    console.log(item.playSong());
  } else if (item instanceof Podcast) {
    console.log(item.playPodcast());
  } else {
    console.log(item.play());
  }
});
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2


```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() { 
    return `Playing: "${this.title}"`; 
  }
}

class Song extends Media{
  constructor(title, artist) {
    super(title);
    this.artist = artist;
  }
  play() {
    return `♪ ${super.play()} by ${this.artist}`;
  }
}

class Podcast extends Media {
  constructor(title, host) {
    super(title);
    this.host = host;
  }
  play() {
    return `🎙️ ${super.play()} hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3")
];

playlist.forEach(item => {
  console.log(item.play());
});
```

The changes I made to `Song` and `Podcast`, is making them both **subclasses** of `Media` and adding a super inside of the constructor to assign `title` to a **property** inside of each **instance**. I also changed the `playSong()` and `playPodcast()` methods to `play()` in both subclasses to use polymorphism in the `forEach`. By using the same name for each, the loop will refer to the **prototype chain** of the class prototype of each instance even if all of them use the same method.

For adding a new `Video` **method**, with the original code, you would have to create a new **class** that takes in a `title` and `creator`, assigned them to **properties** inside the `constructor` and create a new `playVideo()` method. 

Using the modified code, after making `Video` a subclass of `Media`, you can use `super(title)` and only manually assign `creator`. To add on, instead of creating a new `playVideo()` method that needs to be called differently, by using **polymorphism**, we can name it `play()` like in the other classes. Due to polymorphism and the **prototype chain**, each `play()` will refer to their class prototpyes and will return the right string. This also removes each instanceof check in the original.

You can also use `super.play()` in each subclass method in order to reuse the original `play()` method.
