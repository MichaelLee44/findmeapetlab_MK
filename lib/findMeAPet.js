const allDogs = [
    {
        dogName: "Abby",
        breed: "SharPei",
        age: 7
    },
    {
        dogName: "Akino",
        breed: "Husky",
        age: 5
    },
    {
        dogName: "Andy",
        breed: "Terrier, Pit Bull, Mastiff",
        age: 5
    },
    {
        dogName: "Anthony",
        breed: "Terrier, Pit Bull",
        age: 7
    },
    {
        dogName: "Francis",
        breed: "Beagle",
        age: 2
    },
    {
        dogName: "Hailey",
        breed: "Basset Hound",
        age: 2
    },
    {
        dogName: "Ishmael",
        breed: "Terrier, Pit Bull Mix",
        age: 1 //7 months rounded up
    },
    {
        dogName: "Koga",
        breed: "German Shephard",
        age: 2
    },
    {
        dogName: "Priscilla",
        breed: "Cur, Black-Mouth Mix",
        age: 2
    },
    {
        dogName: "Morpheus",
        breed: "Shephard",
        age: 3
    },
    {
        dogName: "Loki Poki",
        breed: "Siberian Husky Mix",
        age: 3,
    },
    {
        dogName: "Cupid",
        breed: "Hound Mix",
        age: 3
    }
];

const showDogs = function(minAge)
{
    let output = document.querySelector(".output");
    let validDogs = [];

    output.innerHTML = ""
    
    if (isNaN(minAge))
    {
        alert("You did not enter a valid number for age.")
        return console.error("Error: Dog age is not an int")
    } else
    {
        minAge = parseInt(minAge);
    }

    allDogs.forEach(
    (dog) => 
    {
        if (dog.age >= minAge)
        {
            validDogs.push(dog);
        }
    }
    );

    console.log(validDogs);

    validDogs.forEach
    (
        (dog) => 
        {
            output.innerHTML+=
            `
            <div id = "animalItem">
                <p>Name: ${dog.dogName}</p>
                <p>Breed: ${dog.breed}</p>
                <p>Age: ${dog.age}</p>
            </div>
            `
        }
    )

    return validDogs;
}