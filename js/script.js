const btnContainer = document.querySelector('#btnContainer')
const galleryImgContainer = document.querySelector('#galleryImgContainer');
const mainImgContainer = document.querySelector('#mainImgContainer')

// Images 
const imagesList = [
    {
        src: "assets/1.jpg",
        alt: "image1",
        title: "title1",
        tags: ['sunset', 'water', 'warm']
    },
    {
        src: "assets/2.jpg",
        alt: "image2",
        title: "title2",
        tags: ['sky', 'balloons', 'blue']
    },
    {
        src: "assets/3.jpg",
        alt: "image3",
        title: "title3",
        tags: ['sunset', 'sky', 'warm']
    },
    {
        src: "assets/4.jpg",
        alt: "image4",
        title: "title4",
        tags: ['balloons', 'summer', 'warm']
    },
    {
        src: "assets/5.jpg",
        alt: "image5",
        title: "title5",
        tags: ['sky', 'dark', 'clouds']
    },
    {
        src: "assets/6.jpg",
        alt: "image6",
        title: "title6",
        tags: ['mountains', 'winter', 'blue']
    },
    {
        src: "assets/7.jpg",
        alt: "image7",
        title: "title7",
        tags: ['sunset', 'warm', 'clouds']
    },
    {
        src: "assets/8.jpg",
        alt: "image8",
        title: "title8",
        tags: ['dark', 'plants', 'winter']
    }
]

// We get array of tags from the images to create later the tag-buttons
const getTagList = () => {
    // Flatten tags  from the imageList array
    let AllTags = imagesList.flatMap(img => img.tags)

    //Remove duplicates entries. 
    return AllTags.filter((tag, index, arr) => arr.indexOf(tag) === index)
}

// We need to get the list of images linked with a specific tag.
const getImageByTag = (tag) => {

    return imagesList.filter((img) => img.tags.includes(tag))
}

// Create buttons based on tags.
const createButtons = tagList => {
    const fragment = document.createDocumentFragment()
    tagList.forEach(tag => {
        const btn = document.createElement('BUTTON')
        btn.textContent = tag
        btn.dataset.tag = tag
        btn.classList = 'tagBtn'
        fragment.append(btn)
    })
    btnContainer.append(fragment)
}

/***
 * this get invoked when function removes the old images whose 
 * tag is not the current we want to show.
*/
const keepValidImages = (tag) => {

    // get img elements that are currently on the screen
    const currentImgElements = galleryImgContainer.querySelectorAll('.imgItem');
    //console.log(currentImgElements)

    // remove img elements who have different tag than the current clicked one.
    currentImgElements.forEach(img => {
        const itemTags = img.getAttribute('data-tags').split(',');
        // console.log(itemTags)
        if (!itemTags.includes(tag)) {
            img.parentElement.remove();
        }
    });
}

/***
 * This function checks if an image already in the dom, it returns boolean value.
 */
const isAlreadyDisplayed = (src) => galleryImgContainer.querySelector(`img[src="${src}"]`);


/***
 * This function simply returns the current main img.
 */
const getMainImg = () => mainImgContainer.querySelector('img')

const setMainImg = (imageData) => {
    let mainImg = document.createElement('IMG')
    mainImg.src = imageData.src
    mainImg.alt = imageData.alt
    mainImg.title = imageData.title
    mainImg.dataset.tags = imageData.tags
    //console.log(mainImg)
    mainImgContainer.append(mainImg)
}
// Showing images by tag after button click.
const showGalleryImages = selectedTag => {

    /*** 
     * Keep only valid images that have commun tag.
     * Others that have different tags than the actual be removed. 
    */
    keepValidImages(selectedTag)

    /**
     * We get next images we want to show who has the wanted tag.
     */
    const imagesWeWantToShow = getImageByTag(selectedTag);
    const fragment = document.createDocumentFragment();

    imagesWeWantToShow.forEach(imageData => {

        //console.log(imageData)
        //console.log(isAlreadyDisplayed(imageData.src))

        // if null means isnot displayed so we need to add the current img to dom
        if (!isAlreadyDisplayed(imageData.src)) {
            const singleImgContainer = document.createElement('DIV');
            const img = document.createElement('IMG');

            img.alt = imageData.alt;
            img.src = imageData.src;
            img.title = imageData.title;
            img.classList.add('imgItem')
            img.dataset.tags = imageData.tags

            singleImgContainer.append(img);
            fragment.append(singleImgContainer);
        }
    });

    galleryImgContainer.append(fragment);
};

// Button click event
btnContainer.addEventListener("click", e => {

    let tag = e.target.dataset.tag
    // console.log(tag)

    if (tag) {
        showGalleryImages(tag)
        //     console.log('Entred button click')
    }
})

const swapMainImg = (oldImg, newImg) => {
    if (oldImg) {

        // save data in temporary variables
        const tempSrc = oldImg.src;
        const tempAlt = oldImg.alt;
        const tempTitle = oldImg.title;
        const tempTags = oldImg.dataset.tags;

        if (!isAlreadyDisplayed(oldImg)) {

            console.log(`image ${oldImg} already exists in the gallery`)
            console.log(oldImg)
            oldImg.parentElement.remove
        } else {
            // swap properties
            oldImg.src = newImg.src;
            oldImg.alt = newImg.alt;
            oldImg.title = newImg.title;
            oldImg.dataset.tags = newImg.dataset.tags;
        }


        newImg.src = tempSrc;
        newImg.alt = tempAlt;
        newImg.title = tempTitle;
        newImg.dataset.tags = tempTags;

    } else {

        //if main img does not exist yet.
        setMainImg(newImg);
    }

}

const setMainTitle = (title) => {
    const imageTitle = mainImgContainer.previousElementSibling
    imageTitle.textContent = title
}

galleryImgContainer.addEventListener("click", e => {

    if (e.target.tagName === 'IMG') {
        const desiredMainImg = e.target;
        const currentMainImg = getMainImg();
        const mainTitle = `Title of ${desiredMainImg.title}`
        //console.log(mainTitle)

        setMainTitle(mainTitle)
        swapMainImg(currentMainImg, desiredMainImg)

    }
})

createButtons(getTagList())