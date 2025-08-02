//..............................................start hero image
import hero1 from './Hero/HomeHero/hero-1.jpg'
import hero2 from './Hero/HomeHero/hero-2.jpg'
import hero3 from './Hero/HomeHero/hero-3.jpg'
import hero4 from './Hero/ExercisesHero/hero-4.jpg'
//...................................end hero image.........................................


//...................................start exercise categoreis image.........................................
import back from './Exersices/Back/back.png'
import chest from './Exersices/Chest/chest.png'
import leggs from './Exersices/Leggs/leggs.png'
import shoulders from './Exersices/Shoulder/shoulder.png'
import bicepss from './Exersices/Biceps/buceps.jpg'
import triceps from './Exersices/Triceps/triceps.png'
import arms from './Exersices/Arms/arms.png'
//...................................end exercise categoreis image.........................................


//...................................start exercise image.........................................
import deadLeft from './Exersices/Back/deadleft.png'
import flatBarBellBenchPress from './Exersices/Chest/flatBarBellBenchPress.png'
import inclineBarBellBenchPress from './Exersices/Chest/‏‏inclineBarBellBenchPress.png'
import shoulderPress from './Exersices/Shoulder/shoulderPress.png'
import squat from './Exersices/Leggs/squat.png'
import biceps from './Exersices/Biceps/file_00000000eb24620ab61523a29434f562.png'
//...................................end exercise image.........................................


//...................................start food image.........................................
import mail from './Food/Protein/mail.jpg'
import eggs from './Food/Protein/eggs.jpg'
import milk from './Food/Protein/milk.jpg'
import fish from './Food/Protein/fish.jpg'
import rice from './Food/Carb/rice.jpg'
import pasta from './Food/Carb/pasta.jpg'
import potato from './Food/Carb/potato.jpg'
import shofan from './Food/Carb/shofan.jpg'
import loz from './Food/Fat/loz.jpg'
import kajo from './Food/Fat/kajo.jpg'
import moasarat from './Food/Fat/mokasarat.jpg'
import oil from './Food/Fat/oil.jpg'
//...................................end food images.........................................

//..............................................start coutchs images.........................................
import coutch_1 from './Cautchs/coutch_1.png'
import coutch_2 from './Cautchs/coutch_2.jpg'
import coutch_3 from './Cautchs/coutch_3.jpg'
import coutch_4 from './Cautchs/coutch_4.jpg'
//..............................................end coutchs images.........................................


//..............................................start costumer images.........................................
import costumer1 from './costumer (1).jpg'
import costumer2 from './costumer (2).jpg'
import costumer3 from './costumer (3).jpg'
import costumer5 from './costumer (5).jpg'
import costumer4 from './costumer (4).jpg'
//..............................................end costumer images.........................................


//...............................................start plans images.........................................
import massPlan from './mass-plan.jpg'
import sechPlan from './sech-plan.jpg'
//...............................................end plans images.........................................


export const heroImages = {
    hero1: hero1,
    hero2: hero2,
    hero3: hero3,
    hero4: hero4,
}
export const workoutImages = {
    deadLeft: deadLeft,
    squat: squat,
    flatBarBellBenchPress: flatBarBellBenchPress,
    shoulderPress: shoulderPress,
    biceps: biceps,
}
export const foodImages = {
    mail: mail,
    milk: milk,
    eggs: eggs,
    fish: fish,
    rice: rice,
    shofan: shofan,
    pasta: pasta,
    potato: potato,
    oil: oil,
    moasarat: moasarat,
    kajo: kajo,
    loz: loz,
}
export const coutchsImages = {
    coutch_1: coutch_1,
    coutch_4: coutch_4,
    coutch_2: coutch_2,
    coutch_3: coutch_3,
}
export const costumersImage = {
    costumer1: costumer1,
    costumer2: costumer2,
    costumer3: costumer3,
    costumer4: costumer4,
    costumer5: costumer5,
}
export const trainingPlansImages = {
    massPlan: massPlan,
    sechPlan: sechPlan
}
export const ExersicesCategoriesImages = {
    chest: chest,
    back: back,
    shoulders: shoulders,
    leggs: leggs,
    biceps: biceps,
    triceps: triceps,
    arms: arms,
}
//قائمة بجميع التمارين والكاتيجوريز
export const exercisesList = {
    'chest': {
        id: 1,
        image: ExersicesCategoriesImages.chest,
        exercises: [
            {
                id: 1,
                category: 'chest',
                name: 'incline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 2,
                category: 'chest',
                name: 'incline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 3,
                category: 'chest',
                name: 'flat barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 4,
                category: 'chest',
                name: 'flat dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 5,
                category: 'chest',
                name: 'desline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 6,
                category: 'chest',
                name: 'desline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 7,
                category: 'chest',
                name: 'machine insline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 8,
                category: 'chest',
                name: 'machine desline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 9,
                category: 'chest',
                name: 'machine chest fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 10,
                category: 'chest',
                name: 'flat dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 11,
                category: 'chest',
                name: 'insline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'desline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 13,
                category: 'chest',
                name: 'cable crossover',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },

        ]
    },
    'back': {
        id: 2,
        image: ExersicesCategoriesImages.back,
        exercises: [
            {
                id: 1,
                category: 'chest',
                name: 'incline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 2,
                category: 'chest',
                name: 'incline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 3,
                category: 'chest',
                name: 'flat barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 4,
                category: 'chest',
                name: 'flat dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 5,
                category: 'chest',
                name: 'desline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 6,
                category: 'chest',
                name: 'desline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 7,
                category: 'chest',
                name: 'machine insline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 8,
                category: 'chest',
                name: 'machine desline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 9,
                category: 'chest',
                name: 'machine chest fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 10,
                category: 'chest',
                name: 'flat dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 11,
                category: 'chest',
                name: 'insline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'desline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'cable crossover',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

        ]
    },
    'shoulder': {
        id: 3,
        image: ExersicesCategoriesImages.shoulders,
        exercises: [
            {
                id: 1,
                category: 'chest',
                name: 'incline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 2,
                category: 'chest',
                name: 'incline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 3,
                category: 'chest',
                name: 'flat barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 4,
                category: 'chest',
                name: 'flat dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 5,
                category: 'chest',
                name: 'desline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 6,
                category: 'chest',
                name: 'desline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 7,
                category: 'chest',
                name: 'machine insline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 8,
                category: 'chest',
                name: 'machine desline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 9,
                category: 'chest',
                name: 'machine chest fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 10,
                category: 'chest',
                name: 'flat dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 11,
                category: 'chest',
                name: 'insline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'desline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'cable crossover',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

        ]
    },
    'leggs': {
        id: 4,
        image: ExersicesCategoriesImages.leggs,
        exercises: [
            {
                id: 1,
                category: 'chest',
                name: 'incline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 2,
                category: 'chest',
                name: 'incline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 3,
                category: 'chest',
                name: 'flat barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 4,
                category: 'chest',
                name: 'flat dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 5,
                category: 'chest',
                name: 'desline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 6,
                category: 'chest',
                name: 'desline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 7,
                category: 'chest',
                name: 'machine insline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 8,
                category: 'chest',
                name: 'machine desline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 9,
                category: 'chest',
                name: 'machine chest fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 10,
                category: 'chest',
                name: 'flat dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 11,
                category: 'chest',
                name: 'insline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'desline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'cable crossover',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

        ]
    },
    'biceps': {
        id: 5,
        image: ExersicesCategoriesImages.biceps,
        exercises: [
            {
                id: 1,
                category: 'chest',
                name: 'incline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 2,
                category: 'chest',
                name: 'incline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 3,
                category: 'chest',
                name: 'flat barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 4,
                category: 'chest',
                name: 'flat dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 5,
                category: 'chest',
                name: 'desline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 6,
                category: 'chest',
                name: 'desline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 7,
                category: 'chest',
                name: 'machine insline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 8,
                category: 'chest',
                name: 'machine desline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 9,
                category: 'chest',
                name: 'machine chest fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 10,
                category: 'chest',
                name: 'flat dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 11,
                category: 'chest',
                name: 'insline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'desline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'cable crossover',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

        ]
    },
    'triceps': {
        id: 6,
        image: ExersicesCategoriesImages.triceps,
        exercises: [
            {
                id: 1,
                category: 'chest',
                name: 'incline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 2,
                category: 'chest',
                name: 'incline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 3,
                category: 'chest',
                name: 'flat barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 4,
                category: 'chest',
                name: 'flat dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 5,
                category: 'chest',
                name: 'desline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 6,
                category: 'chest',
                name: 'desline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 7,
                category: 'chest',
                name: 'machine insline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 8,
                category: 'chest',
                name: 'machine desline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 9,
                category: 'chest',
                name: 'machine chest fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 10,
                category: 'chest',
                name: 'flat dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 11,
                category: 'chest',
                name: 'insline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'desline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'cable crossover',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

        ]
    },
    'arms': {
        id: 7,
        image: ExersicesCategoriesImages.arms,
        exercises: [
            {
                id: 1,
                category: 'chest',
                name: 'incline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: inclineBarBellBenchPress
            },
            {
                id: 2,
                category: 'chest',
                name: 'incline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 3,
                category: 'chest',
                name: 'flat barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 4,
                category: 'chest',
                name: 'flat dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 5,
                category: 'chest',
                name: 'desline barbell bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 6,
                category: 'chest',
                name: 'desline dumble bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 7,
                category: 'chest',
                name: 'machine insline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

            {
                id: 8,
                category: 'chest',
                name: 'machine desline bench press',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 9,
                category: 'chest',
                name: 'machine chest fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 10,
                category: 'chest',
                name: 'flat dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 11,
                category: 'chest',
                name: 'insline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'desline dumbbell fly',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },
            {
                id: 12,
                category: 'chest',
                name: 'cable crossover',
                targetMuscles: 'upper pecctoral muscle',
                synergisticMuscles: 'chest muscle:primary impact and triceps muscle and front deltoid muscles',
                desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus explicabo eum incidunt iste dicta! Laboriosam natus eveniet reiciendis iste delectus sapiente dolores illo! Tempore, consequatur. Ducimus modi sapiente nostrum aspernatur!',
                advice: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit,Lorem ipsum dolor sit amet consectetur, adipisicing elit.',
                image: flatBarBellBenchPress
            },

        ]
    },

}
//خطط تدريبية
export const plans = [
    {
        id: 1,
        name: 'beginner',
        duration: '4-8 weeks',
        description: 'ideal plan for bodybuilding to build a strong foundation',
        programs: [
            {
                day: 'Monday',
                muscles: 'chest & triceps',
                exercises: [
                    'Barbell Bench press 3 sets 12-10-8 reps',
                    'Dumbell Press 3 sets 12-10-8 reps',
                    'Dumbell fly 3 sets 12x3 reps',
                    'cable Pushdown 3sets 12-10 reps',
                    'overhead dumbell extention 3 sets x 10 reps'
                ]
            },
            {
                day: 'tuesday',
                muscles: 'rest',
            },
            {
                day: 'wednesday',
                muscles: 'back & biceps',
                exercises: [
                    'lat pulldown 3 sets 12-10-8 reps',
                    'deadlift 3 sets 6-8 reps',
                    'barbell row 3 sets 8-10 reps',
                    'barbell curl 3 sets 12-10 reps',
                    'dumbel curl 3 sets x 10 reps per arm'
                ]
            },
            {
                day: 'friday',
                muscles: 'legs & shoulders',
                exercises: [
                    'squat 4 sets 6-10 reps',
                    'legs press 3 sets 10-12 reps',
                    'legs extension 3 sets 12 reps',
                    'barbell shoulder press 3 sets 8-10 reps',
                    'laterial 3 sets x 10 reps'
                ]
            },



        ],
        Image: trainingPlansImages.massPlan
    },

    {
        id: 2,
        name: 'intermediate',
        duration: '8-12 weeks',
        description: 'intermediate plan to increase muscle mass and strength',
        programs: [
            {
                day: 'Monday',
                muscles: 'chest',
                exercises: [
                    'incline bench press 4 sets 6-8 reps',
                    'dumbell press 3 sets 8-10 reps',
                    'cable fly 3 sets 12 reps',
                    'flat bench press 3 sets 8  reps ',
                    'push-ups  3 sets to failur',
                ]
            },
            {
                day: 'tuesday',
                muscles: 'back',
                exercises: [
                    'lat pulldown 4 sets 8-10 reps',
                    'deadlift 3 sets 5 reps',
                    'dumbell row 3 sets 10 reps',
                    'dumbell row 3 sets 8  reps ',
                    'face pull  3 sets 12 reps',
                ]
            },

            {
                day: 'wednesday',
                muscles: 'legs',
                exercises: [
                    'squat 5 sets 5 reps',
                    'leg press 4 sets 8-10 reps',
                    'leg crul 3 sets 10-12 reps',
                    'calf raise 4 sets 15 reps ',
                    'lunges  3 sets 10 steps',
                ]
            },
            {
                day: 'thursday',
                muscles: 'shoulders',
                exercises: [
                    'overhead press 5 sets 8-12 reps',
                    'lateral raise 4 sets 8-10 reps',
                    'front rise 3 sets 10-12 reps',
                    'rear delt fly 4 sets 8-12 reps ',
                    'shrugs  3 sets 12 reps',
                ]
            },
            {
                day: 'friday',
                muscles: 'arms',
                exercises: [
                    'barbell curl 4 sets 8 reps',
                    'rope pushdown 3 sets 10 reps',
                    'hummer curl 3 sets 10 reps',
                    'close grip nbench press 3 sets 8 reps ',
                    'wirst curl  3 sets 15 reps',
                ]
            },
        ],
        Image: trainingPlansImages.sechPlan
    },
    {
        id: 3,
        name: 'advanced',
        duration: '8-12 weeks',
        description: 'intermediate plan to increase muscle mass and strength',
        programs: [
            {
                day: 'Monday',
                muscles: 'chest',
                exercises: [
                    'incline bench press 4 sets 6-8 reps',
                    'dumbell press 3 sets 8-10 reps',
                    'cable fly 3 sets 12 reps',
                    'flat bench press 3 sets 8  reps ',
                    'push-ups  3 sets to failur',
                ]
            },
            {
                day: 'tuesday',
                muscles: 'back',
                exercises: [
                    'lat pulldown 4 sets 8-10 reps',
                    'deadlift 3 sets 5 reps',
                    'dumbell row 3 sets 10 reps',
                    'dumbell row 3 sets 8  reps ',
                    'face pull  3 sets 12 reps',
                ]
            },

            {
                day: 'wednesday',
                muscles: 'legs',
                exercises: [
                    'squat 5 sets 5 reps',
                    'leg press 4 sets 8-10 reps',
                    'leg crul 3 sets 10-12 reps',
                    'calf raise 4 sets 15 reps ',
                    'lunges  3 sets 10 steps',
                ]
            },

            {
                day: 'thursday',
                muscles: 'shoulders',
                exercises: [
                    'overhead press 5 sets 8-12 reps',
                    'lateral raise 4 sets 8-10 reps',
                    'front rise 3 sets 10-12 reps',
                    'rear delt fly 4 sets 8-12 reps ',
                    'shrugs  3 sets 12 reps',
                ]
            },
            {
                day: 'friday',
                muscles: 'arms',
                exercises: [
                    'barbell curl 4 sets 8 reps',
                    'rope pushdown 3 sets 10 reps',
                    'hummer curl 3 sets 10 reps',
                    'close grip nbench press 3 sets 8 reps ',
                    'wirst curl  3 sets 15 reps',
                ]
            },
        ],
        Image: trainingPlansImages.sechPlan
    },
    {
        id: 4,
        name: 'cutting',
        duration: '6-10 weeks',
        description: 'fat burning plan while maintaining muscle mass',
        programs: [
            {
                day: 'monday',
                muscles: 'chest & cardio',
                exercises: [
                    'flat bench press (4 sets) X (8-10 reps)',
                    'dumbbell press (3 sets) X (10-12 reps)',
                    'cable fly (3 sets) to failure',
                    'treadmill running 20 minutes',
                    'jump rope 10 minutes'
                ]
            },
            {
                day: 'tuesday',
                muscles: 'back & cardio',
                exercises: [
                    'lat pulldown (4 sets) X (10-12 reps)',
                    'barbell row (3 sets) X (8-10 reps)',
                    'face pull (3 sets) X (12 reps)',
                    'pull ups (3 sets) to failure',
                    'stationary bie 25 minutes',
                    'brisk walking 15 minutes'
                ]
            },

            {
                day: 'wednesday',
                muscles: 'legs',
                exercises: [
                    'squat (4 sets) X (10-12 reps)',
                    'leg press (3 sets) X (12 reps)',
                    'leg curl (3 sets) X (12 reps)',
                    'calf raise (4 sets) X (15 reps)',
                    'lunges (3 sets) X (12 step per leg)',
                    'stair climbing 15 minutes'
                ]
            },
            {
                day: 'friday',
                muscles: 'arms',
                exercises: [
                    'barbell curl  (3 sets) X (10-12 reps)',
                    'rope rushdown (3 sets) X (12 reps)',
                    'hammer (3 sets) X (10 reps)',
                    'close grip bench press (3 sets) X (10 reps)',
                    'wrist curl (3 sets) X (15 rep)',
                    'jump rope 10 minutes'
                ]
            },

            {
                day: 'saturday',
                muscles: 'intensive cardio',
                exercises: [
                    'sprinting   (15 rounds) X (30 seconds)',
                    'circuit training  30 minutes',
                    'HIIT 20 minutes',
                    'swimming 30 minutes (optional)',
                    'brisk walking 45 minutes',
                ]
            },
        ],
        Image: trainingPlansImages.massPlan
    },
    {
        id: 5,
        name: 'professional',
        duration: '16-20 weeks',
        description: 'professional competition plan with precise muscle splitting',
        programs: [
            {
                day: 'monday',
                muscles: 'upper chest & triceps',
                exercises: [
                    'incline bench press (6 sets) X (4-6 reps)',
                    'incline dumbbell press (4 sets) X (6-8 reps)',
                    'cable fly (4 sets) X (8-10 reps)',
                    'close grip bench press (4 sets) X (6 reps)',
                    'cable pushdown (4 sets) X (8 reps)',
                    'overhead dumbbell extension (3 sets) X (10 reps)',
                ]
            },
            {
                day: 'tuesday',
                muscles: 'lower back & biceps',
                exercises: [
                    'daedLift (6 sets) X (3-5 reps)',
                    'leg press (5 sets) X (6 reps)',
                    'leg extension (4 sets) X (8 reps)',
                    'lunges (4 sets) X (10 steps per leg)',
                    'calf raise (6 sets) X (10 reps)',
                    'keg curl (3 sets) X (10 reps)'
                ]
            },

            {
                day: 'wednesday',
                muscles: 'legs',
                exercises: [
                    'squat (4 sets) X (10-12 reps)',
                    'leg press (3 sets) X (12 reps)',
                    'leg curl (3 sets) X (12 reps)',
                    'calf raise (4 sets) X (15 reps)',
                    'lunges (3 sets) X (12 step per leg)',
                    'stair climbing 15 minutes'
                ]
            },
            {
                day: 'thursday',
                muscles: 'lower chest & triceps',
                exercises: [
                    'desline bench press  (6 sets) X (4-6 reps)',
                    'desline bumbell press (4 sets) X (6-8 reps)',
                    'cable fly (4 sets) X (8-10 reps)',
                    'close grip bench press (4 sets) X (6 reps)',
                    'cable pushdown (4 sets) X (8 rep)',
                    'overhead dumbbell extension (3 sets) X (10 rep)'
                ]
            },

            {
                day: 'friday',
                muscles: 'upper back & biceps',
                exercises: [
                    'lat pulldown   (6 sets) X (5 reps)',
                    'barbell row  (5 sets) X (5 reps)',
                    'barbell row (4 sets) X (6-8 reps)',
                    'barbell curl (5 sets) X (6 reps)',
                    'dambell curl (4 sets) X (8 reps)',
                    'concentration curl (3 sets) X (10 reps)',
                ]
            },

            {
                day: 'saturday',
                muscles: 'rear lrgs & shiulder',
                exercises: [
                    'leg curl   (6 sets) X (6 reps)',
                    'lunges  (5 sets) X (10 reps)',
                    'calf raise (6 sets) X (10 reps)',
                    'over head press (5 sets) X (5 reps)',
                    'lateral raise (4 sets) X (8 reps)',
                    'rear delt fly (3 sets) X (8 reps)',
                ]
            },

            {
                day: 'sunday',
                muscles: 'cardio & rehab exercises',
                exercises: [
                    'light jogging 30 minutes',
                    'rehab exercises 20 minutes',
                    'yoga 30 minutes',
                    'massage 1 hour)',
                    'light swimming 30 minutes(optional)',
                ]
            },
        ],
        Image: trainingPlansImages.massPlan
    }

]

export const team = [
    {
        id: 1,
        name: 'samer salameh',
        experience: 10,
        facebook: '',
        instagram: '',
        whatApp: '',
        image: coutchsImages.coutch_1
    },
    {
        id: 1,
        name: 'esraa shaaban',
        experience: 8,
        facebook: '',
        instagram: '',
        whatApp: '',
        image: coutchsImages.coutch_2
    },

    {
        id: 1,
        name: 'nada mehran',
        experience: 8,
        facebook: '',
        instagram: '',
        whatApp: '',
        image: coutchsImages.coutch_3
    },

    {
        id: 1,
        name: 'badr abdAllah',
        experience: 8,
        facebook: '',
        instagram: '',
        whatApp: '',
        image: coutchsImages.coutch_4
    },
]

//اظمة غذائية
export const Nutrition_Systems = [
    {
        id: 1,
        name: 'weight loss deit',
        goal: 'fat loss while preserving muscles mass',
        calories: 1500,
        protein: 112,
        carb: 150,
        fats: 50,
        mealPlan: [
            {
                time: '8 AM',
                Meal: 'Breafast',
                foods: ['3 boiled eggs', '1 cucumber', 'blac coffee'],
                calories: 100
            },
            {
                time: '12 AM',
                Meal: 'post worout',
                foods: ['30g protein powder'],
                calories: 120
            },
            {
                time: '2 AM',
                Meal: 'lunch',
                foods: ['100g chicen breast', '150g brown rice cooed', 'green salad'],
                calories: 450
            },
            {
                time: '4 AM',
                Meal: 'snack',
                foods: ['170g gree yogurt', '10 alomonds(12g)'],
                calories: 200
            },
            {
                time: '8 AM',
                Meal: 'dinner',
                foods: ['120g grilled fish', '1 cup broccoli(90g)', '1 tsp olive oil(5g)'],
                calories: 280
            },
        ],
        image: ''
    },
    {
        id: 2,
        isWithExercise: true,
        name: 'muscle building diet',
        goal: 'muscle groth and fast recovery',
        calories: 2500,
        protein: 219,
        carb: 181,
        fats: 56,
        mealPlan: [
            {
                time: '8 AM',
                Meal: 'Breafast',
                foods: ['80g oats', '1 cup milk(240ml)', '1 banana(120g)', '1 tbsp FB(16g)'],
                calories: 600
            },
            {
                time: '11 AM',
                Meal: 'pre worout',
                foods: ['2 rice cakes(20g)', '1 tbsp honey(21g)'],
                calories: 150
            },
            {
                time: '1 AM',
                Meal: 'post worKout',
                foods: ['30g protein', '1 banana(120g)'],
                calories: 250
            },
            {
                time: '3 AM',
                Meal: 'lunch',
                foods: ['150g beef', '1 medium sweet potato(130g)', '1/2 avocado(70g)'],
                calories: 700
            },
            {
                time: '6 AM',
                Meal: 'snack',
                foods: ['1/2 cup cottage cheese(115g)', '15 almonds(18g)'],
                calories: 280
            },
            {
                time: '9 AM',
                Meal: 'dinner',
                foods: ['1 cup cooked pasta(140g)', 'chicken(100g)', '1/2 cup tomato sause(120g)'],
                calories: 280
            },
        ],
        image: ''
    },
    {
        id: 3,
        isWithExercise: true,
        name: 'balanced healthy diet',
        goal: 'sustainable energy and better athletic perfotmance',
        calories: 2000,
        protein: 125,
        carb: 250,
        fats: 56,
        mealPlan: [
            {
                time: '8 AM',
                Meal: 'Breafast',
                foods: ['60g oats', '1 cup milk(240ml)', '1 tbsp chia seeds(12g)'],
                calories: 400
            },
            {
                time: '11 AM',
                Meal: 'pre worout',
                foods: ['1 slice whole weat toast(30g)', '1 tbsp honey(21g)'],
                calories: 200
            },
            {
                time: '1 AM',
                Meal: 'post worKout',
                foods: ['30g protein', '1 cup strawberries(150g)'],
                calories: 250
            },
            {
                time: '3 AM',
                Meal: 'lunch',
                foods: ['120g salmon', '1/2 cup cooked quinoa(90g)', '1 cup grilled veggies(150g)'],
                calories: 550
            },
            {
                time: '6 AM',
                Meal: 'snack',
                foods: ['1/2 cup cottage cheese(115g)', '15 almonds(18g)'],
                calories: 280
            },
            {
                time: '9 AM',
                Meal: 'dinner',
                foods: ['20 almonds(24g)', '1 medium apple (180g)'],
                calories: 300
            },
        ],
        image: ''
    },
    {
        id: 4,
        isWithExercise: false,
        name: 'energy boost diet',
        goal: 'Enhance mental and physical performance with sustained energy',
        calories: 2200,
        protein: 104,
        carb: 250,
        fats: 85,
        mealPlan: [
            {
                time: '7 AM',
                Meal: 'Breafast',
                foods: ['50g oats', '15g honey', '30g walnuts', '250ml whole milk'],
                calories: 500
            },
            {
                time: '10 AM',
                Meal: 'snack',
                foods: ['120g banana ', '16g peanut butter'],
                calories: 300
            },
            {
                time: '1 AM',
                Meal: 'lunch',
                foods: ['195 cooked rice drown', '120g salamon', '45g brocoli'],
                calories: 250
            },
            {
                time: '4 AM',
                Meal: 'snack',
                foods: ['30g dark chocolate (85%)', '30g almound(15 piece)'],
                calories: 550
            },
            {
                time: '7 AM',
                Meal: 'dinner',
                foods: ['150g chicken breast', '130g sweet potato', '180g spinach'],
                calories: 280
            },

        ],
        image: ''
    },
    {
        id: 5,
        isWithExercise: false,
        name: 'gut health diet',
        goal: 'improve digestion and gut microbiom balance',
        calories: 1900,
        protein: 88,
        carb: 210,
        fats: 70,
        mealPlan: [
            {
                time: '8 AM',
                Meal: 'Breafast',
                foods: ['170g gree yogurt', '25g oats', '12g chia seeds'],
                calories: 400
            },
            {
                time: '11 AM',
                Meal: 'snack',
                foods: ['180g apple ', '60g hummuns'],
                calories: 300
            },
            {
                time: '2 PM',
                Meal: 'lunch',
                foods: ['240ml lentil soup', '40 whole wheat bread'],
                calories: 500
            },
            {
                time: '5 AM',
                Meal: 'snack',
                foods: ['240ml kombucha', '75g cucumber'],
                calories: 150
            },
            {
                time: '8 AM',
                Meal: 'dinner',
                foods: ['120g grilled fish', '120g pumpkin puree', '150g mixed veggies'],
                calories: 280
            },

        ],
        image: ''
    },
    {
        id: 6,
        isWithExercise: true,
        name: 'enurance athlete diet',
        goal: 'fuel prolonged physical endurance activities',
        calories: 3000,
        protein: 135,
        carb: 400,
        fats: 90,
        mealPlan: [
            {
                time: '6 AM',
                Meal: 'Breafast',
                foods: ['80g whole wheat pancakes', '15g hunney', '120g banana'],
                calories: 700
            },
            {
                time: '9 AM',
                Meal: 'pre worout',
                foods: ['40g whole wheat toast', '50g avocado', '15g hunney'],
                calories: 300
            },
            {
                time: '12 PM',
                Meal: 'post worout',
                foods: ['300g white rice', '150g lean beef', '150g roasted veggies', '240g orange juice'],
                calories: 400
            },
            {
                time: '3 AM',
                Meal: 'snack',
                foods: ['30g mixed nuts', '45g dates(3 pieces)', '240ml milk'],
                calories: 500
            },
            {
                time: '6 AM',
                Meal: 'dinner',
                foods: ['120g dry whole wheat pasta', '100g shrimp', '120g tomato sause'],
                calories: 600
            },

        ],
        image: ''
    },

]

//قائمة بجميع الغذية
export const Nutrition_Sources_prev = {
    protein: {
        'Meat And poultry': {
            food: [
                {
                    id: 1,
                    name: 'grilled chicen breast',
                    protein: 31,
                    fats: 3.6,
                    carbs: 0,
                    calories: 165,
                    notes: 'Low fat,rich in niacin'
                },
                {
                    id: 2,
                    name: 'chicken thigh(with skin)',
                    protein: 26,
                    fats: 10,
                    carbs: 0,
                    calories: 209,
                    notes: 'higher fat than breast'
                },
                {
                    id: 3,
                    name: 'lean beef(steak)',
                    protein: 26,
                    fats: 15,
                    carbs: 0,
                    calories: 250,
                    notes: 'excellent dource of iron and zinc'
                },
                {
                    id: 4,
                    name: 'lamb(shoulder)',
                    protein: 25,
                    fats: 21,
                    carbs: 0,
                    calories: 294,
                    notes: 'rich in vitamin B12'
                },
                {
                    id: 5,
                    name: 'turkey breast',
                    protein: 29,
                    fats: 2,
                    carbs: 0,
                    calories: 135,
                    notes: 'ideal for dieting'
                },
                {
                    id: 6,
                    name: 'veal',
                    protein: 28,
                    fats: 8,
                    carbs: 0,
                    calories: 172,
                    notes: 'heigh quality protein'
                },
                {
                    id: 7,
                    name: 'rabbit meat',
                    protein: 29,
                    fats: 8,
                    carbs: 0,
                    calories: 173,
                    notes: 'leand and easy to digest'
                },
                {
                    id: 8,
                    name: 'duck meat',
                    protein: 23,
                    fats: 12,
                    calories: 211,
                    carbs: 0,
                    notes: 'high in iron but fatty'
                },
            ],
            image: '1'
        },
        'sea food': {
            food: [
                {
                    id: 9,
                    name: 'fresh tuna',
                    protein: 29,
                    fats: 6,
                    carbs: 0,
                    calories: 184,
                    notes: 'great source of omega-3'
                },
                {
                    id: 10,
                    name: 'fresh salamon',
                    protein: 20,
                    fats: 13,
                    carbs: 0,
                    calories: 208,
                    notes: 'boots heart and brain health'
                },
                {
                    id: 11,
                    name: 'boiled shrimp',
                    protein: 24,
                    fats: 0.3,
                    carbs: 0,
                    calories: 99,
                    notes: 'low in calories and fat'
                },
                {
                    id: 12,
                    name: 'raw oysters',
                    protein: 9,
                    fats: 2,
                    calories: 51,
                    carbs: 0,
                    notes: 'high in zin and vitamin B12'
                },
                {
                    id: 13,
                    name: 'crab meat',
                    protein: 19,
                    fats: 2,
                    calories: 97,
                    carbs: 0,
                    notes: 'good source of selenium'
                },
                {
                    id: 14,
                    name: 'grilled cod',
                    protein: 23,
                    fats: 0.9,
                    carbs: 0,
                    calories: 105,
                    notes: 'low fat,rich  in phosphorus'
                },
                {
                    id: 15,
                    name: 'maceret',
                    protein: 19,
                    fats: 14,
                    carbs: 0,
                    calories: 205,
                    notes: 'excellent omega-3 source'
                },
            ],
            image: '1'
        },
        'eggs and dairy': {
            food: [
                {
                    id: 15,
                    name: 'whole boiled egg',
                    protein: 13,
                    fats: 11,
                    carbs: 0,
                    calories: 143,
                    notes: 'contains all essential amino acids'
                },
                {
                    id: 16,
                    name: 'egg white(3 eggs)',
                    protein: 11,
                    fats: 0,
                    carbs: 0,
                    calories: 52,
                    notes: 'pure protein no fats'
                },
                {
                    id: 17,
                    name: 'cheddar cheese',
                    protein: 25,
                    fats: 34,
                    carbs: 0,
                    calories: 403,
                    notes: 'high fat but rich in calcium'
                },
                {
                    id: 18,
                    name: 'low-fat cottage cheese',
                    protein: 12,
                    fats: 0.5,
                    carbs: 0,
                    calories: 72,
                    notes: 'ideal for diets and athletes'
                },
                {
                    id: 19,
                    name: 'full-fat greek yogurt',
                    protein: 9,
                    fats: 5,
                    calories: 97,
                    carbs: 0,
                    notes: 'rich in probiotics'
                },
                {
                    id: 20,
                    name: 'whole milk',
                    protein: 3.2,
                    fats: 3.6,
                    calories: 60,
                    carbs: 0,
                    notes: 'source of calcium and B12'
                },
                {
                    id: 21,
                    name: 'feta cheese',
                    protein: 14,
                    fats: 21,
                    calories: 264,
                    carbs: 0,
                    notes: 'high fat but tasty'
                },
                {
                    id: 22,
                    name: 'low-fat mozzarella',
                    protein: 24,
                    fats: 11,
                    carbs: 0,
                    calories: 254,
                    notes: 'great fo pizza/sandwiches'
                },
                {
                    id: 23,
                    name: 'incelandic yogurt(Skyr)',
                    protein: 11,
                    fats: 0.4,
                    carbs: 0,
                    calories: 59,
                    notes: 'high protein no sugar'
                },
            ],
            image: '1'
        },
        'legumes and grains': {
            food: [
                {
                    id: 24,
                    name: 'bolled lentils',
                    protein: 9,
                    fats: 20,
                    carbs: 0,
                    calories: 116,
                    notes: 'high in fiber and iron'
                },
                {
                    id: 24,
                    name: 'boiled soybeans',
                    protein: 36,
                    fats: 30,
                    carbs: 0,
                    calories: 446,
                    notes: 'complete plant protein'
                },
                {
                    id: 24,
                    name: 'boiled chicpaes',
                    protein: 8,
                    fats: 27,
                    carbs: 0,
                    calories: 164,
                    notes: 'good magnesium source'
                },
                {
                    id: 25,
                    name: 'boiled black beans',
                    protein: 8.9,
                    fats: 23,
                    carbs: 0,
                    calories: 132,
                    notes: 'rich in antioxidants'
                },
                {
                    id: 26,
                    name: 'white beans',
                    protein: 9,
                    fats: 25,
                    carbs: 0,
                    calories: 139,
                    notes: 'promotes fullness regulates blood sugar'
                },
                {
                    id: 27,
                    name: 'boiled green peas',
                    protein: 5,
                    fats: 14,
                    carbs: 0,
                    calories: 81,
                    notes: 'contain some protein'
                },
                {
                    id: 28,
                    name: 'cooked quinoa',
                    protein: 4,
                    fats: 21,
                    carbs: 0,
                    calories: 120,
                    notes: 'plete protein high fiber'
                },
                {
                    id: 29,
                    name: 'roasted chicpea flour',
                    protein: 20,
                    fats: 6,
                    carbs: 0,
                    calories: 387,
                    notes: 'used in hummus'
                },
                {
                    id: 30,
                    name: 'boiled lupini beans',
                    protein: 16,
                    fats: 7,
                    carbs: 0,
                    calories: 119,
                    notes: 'high in fiber and magnesium'
                },

            ],
            image: '1'
        },
        'nuts and seeds': {
            food: [
                {
                    id: 31,
                    name: 'almonds',
                    protein: 21,
                    fats: 49,
                    carbs: 0,
                    calories: 579,
                    notes: 'rich in vetamin E and magnisium'
                },
                {
                    id: 32,
                    name: 'roasted peanuts',
                    protein: 26,
                    fats: 49,
                    calories: 567,
                    carbs: 0,
                    notes: 'heigh calories but healthy'
                },
                {
                    id: 33,
                    name: 'chia seeds',
                    protein: 16,
                    fats: 31,
                    carbs: 0,
                    calories: 486,
                    notes: 'high in omega-3 and fibers'
                },
                {
                    id: 34,
                    name: 'pumpkin seeds',
                    protein: 19,
                    fats: 49,
                    carbs: 0,
                    calories: 559,
                    notes: 'source of magnesium and zink'
                },
                {
                    id: 35,
                    name: 'cashews',
                    protein: 18,
                    fats: 44,
                    carbs: 0,
                    calories: 553,
                    notes: 'contains iron and zinc'
                },
                {
                    id: 36,
                    name: 'flaxseeds',
                    protein: 18,
                    fats: 42,
                    carbs: 0,
                    calories: 534,
                    notes: 'support digestion and heart health'
                },
                {
                    id: 37,
                    name: 'walnuts',
                    protein: 15,
                    fats: 65,
                    carbs: 0,
                    calories: 654,
                    notes: 'high in omega-3 but fatty'
                },
                {
                    id: 38,
                    name: 'sunFlowers seeds',
                    protein: 21,
                    fats: 51,
                    carbs: 0,
                    calories: 584,
                    notes: 'rich in vitamin E and selenium'
                },
            ],
            image: '1'
        },
        'plant-based protein alternatives': {
            food: [
                {
                    id: 39,
                    name: 'firm tofu',
                    protein: 10,
                    fats: 2,
                    calories: 76,
                    carbs: 0,
                    notes: 'calcium source'
                },
                {
                    id: 40,
                    name: 'seitan(wheat gluten)',
                    protein: 25,
                    fats: 4,
                    carbs: 0,
                    calories: 120,
                    notes: 'high protein but incomplete'
                },
                {
                    id: 41,
                    name: 'pea protein powder',
                    protein: 80,
                    fats: 5,
                    carbs: 0,
                    calories: 400,
                    notes: 'gluten free'
                },
                {
                    id: 42,
                    name: 'brown rice protein',
                    protein: 25,
                    fats: 6,
                    carbs: 0,
                    calories: 370,
                    notes: 'good for soy allergies'
                },
            ],
            image: '1'
        }
    },
    carbs: {

    },
    fats: {

    },
    fibers: {

    }
}

export const Nutrition_Sources = [
   //  protein
      {
         name : 'Meat And poultry' ,
         sourceCategory : "protein" ,
         food: [
            {
                id: 1,
                name: 'grilled chicen breast',
                protein: 31,
                fats: 3.6,
                carbs: 0,
                calories: 165,
                notes: 'Low fat,rich in niacin'
            },
            {
                id: 2,
                name: 'chicken thigh(with skin)',
                protein: 26,
                fats: 10,
                carbs: 0,
                calories: 209,
                notes: 'higher fat than breast'
            },
            {
                id: 3,
                name: 'lean beef(steak)',
                protein: 26,
                fats: 15,
                carbs: 0,
                calories: 250,
                notes: 'excellent dource of iron and zinc'
            },
            {
                id: 4,
                name: 'lamb(shoulder)',
                protein: 25,
                fats: 21,
                carbs: 0,
                calories: 294,
                notes: 'rich in vitamin B12'
            },
            {
                id: 5,
                name: 'turkey breast',
                protein: 29,
                fats: 2,
                carbs: 0,
                calories: 135,
                notes: 'ideal for dieting'
            },
            {
                id: 6,
                name: 'veal',
                protein: 28,
                fats: 8,
                carbs: 0,
                calories: 172,
                notes: 'heigh quality protein'
            },
            {
                id: 7,
                name: 'rabbit meat',
                protein: 29,
                fats: 8,
                carbs: 0,
                calories: 173,
                notes: 'leand and easy to digest'
            },
            {
                id: 8,
                name: 'duck meat',
                protein: 23,
                fats: 12,
                calories: 211,
                carbs: 0,
                notes: 'high in iron but fatty'
            },
         ],
         image: '1'
      },
      {
         name : 'sea food' ,
         sourceCategory : "protein" ,
         food: [
            {
                id: 9,
                name: 'fresh tuna',
                protein: 29,
                fats: 6,
                carbs: 0,
                calories: 184,
                notes: 'great source of omega-3'
            },
            {
                id: 10,
                name: 'fresh salamon',
                protein: 20,
                fats: 13,
                carbs: 0,
                calories: 208,
                notes: 'boots heart and brain health'
            },
            {
                id: 11,
                name: 'boiled shrimp',
                protein: 24,
                fats: 0.3,
                carbs: 0,
                calories: 99,
                notes: 'low in calories and fat'
            },
            {
                id: 12,
                name: 'raw oysters',
                protein: 9,
                fats: 2,
                calories: 51,
                carbs: 0,
                notes: 'high in zin and vitamin B12'
            },
            {
                id: 13,
                name: 'crab meat',
                protein: 19,
                fats: 2,
                calories: 97,
                carbs: 0,
                notes: 'good source of selenium'
            },
            {
                id: 14,
                name: 'grilled cod',
                protein: 23,
                fats: 0.9,
                carbs: 0,
                calories: 105,
                notes: 'low fat,rich  in phosphorus'
            },
            {
                id: 15,
                name: 'maceret',
                protein: 19,
                fats: 14,
                carbs: 0,
                calories: 205,
                notes: 'excellent omega-3 source'
            },
         ],
         image: '1'
      },
      {
         name : 'eggs and dairy' ,
         sourceCategory : "protein" ,
         food: [
            {
                id: 15,
                name: 'whole boiled egg',
                protein: 13,
                fats: 11,
                carbs: 0,
                calories: 143,
                notes: 'contains all essential amino acids'
            },
            {
                id: 16,
                name: 'egg white(3 eggs)',
                protein: 11,
                fats: 0,
                carbs: 0,
                calories: 52,
                notes: 'pure protein no fats'
            },
            {
                id: 17,
                name: 'cheddar cheese',
                protein: 25,
                fats: 34,
                carbs: 0,
                calories: 403,
                notes: 'high fat but rich in calcium'
            },
            {
                id: 18,
                name: 'low-fat cottage cheese',
                protein: 12,
                fats: 0.5,
                carbs: 0,
                calories: 72,
                notes: 'ideal for diets and athletes'
            },
            {
                id: 19,
                name: 'full-fat greek yogurt',
                protein: 9,
                fats: 5,
                calories: 97,
                carbs: 0,
                notes: 'rich in probiotics'
            },
            {
                id: 20,
                name: 'whole milk',
                protein: 3.2,
                fats: 3.6,
                calories: 60,
                carbs: 0,
                notes: 'source of calcium and B12'
            },
            {
                id: 21,
                name: 'feta cheese',
                protein: 14,
                fats: 21,
                calories: 264,
                carbs: 0,
                notes: 'high fat but tasty'
            },
            {
                id: 22,
                name: 'low-fat mozzarella',
                protein: 24,
                fats: 11,
                carbs: 0,
                calories: 254,
                notes: 'great fo pizza/sandwiches'
            },
            {
                id: 23,
                name: 'incelandic yogurt(Skyr)',
                protein: 11,
                fats: 0.4,
                carbs: 0,
                calories: 59,
                notes: 'high protein no sugar'
            },
         ],
         image: '1'
      },
      {
         name : 'legumes and grains' ,
         sourceCategory : "protein" ,
         food: [
            {
                id: 24,
                name: 'bolled lentils',
                protein: 9,
                fats: 20,
                carbs: 0,
                calories: 116,
                notes: 'high in fiber and iron'
            },
            {
                id: 24,
                name: 'boiled soybeans',
                protein: 36,
                fats: 30,
                carbs: 0,
                calories: 446,
                notes: 'complete plant protein'
            },
            {
                id: 24,
                name: 'boiled chicpaes',
                protein: 8,
                fats: 27,
                carbs: 0,
                calories: 164,
                notes: 'good magnesium source'
            },
            {
                id: 25,
                name: 'boiled black beans',
                protein: 8.9,
                fats: 23,
                carbs: 0,
                calories: 132,
                notes: 'rich in antioxidants'
            },
            {
                id: 26,
                name: 'white beans',
                protein: 9,
                fats: 25,
                carbs: 0,
                calories: 139,
                notes: 'promotes fullness regulates blood sugar'
            },
            {
                id: 27,
                name: 'boiled green peas',
                protein: 5,
                fats: 14,
                carbs: 0,
                calories: 81,
                notes: 'contain some protein'
            },
            {
                id: 28,
                name: 'cooked quinoa',
                protein: 4,
                fats: 21,
                carbs: 0,
                calories: 120,
                notes: 'plete protein high fiber'
            },
            {
                id: 29,
                name: 'roasted chicpea flour',
                protein: 20,
                fats: 6,
                carbs: 0,
                calories: 387,
                notes: 'used in hummus'
            },
            {
                id: 30,
                name: 'boiled lupini beans',
                protein: 16,
                fats: 7,
                carbs: 0,
                calories: 119,
                notes: 'high in fiber and magnesium'
            },

         ],
         image: '1'
      },
      {
         name : 'nuts and seeds' ,
         sourceCategory : "protein" ,
         food: [
            {
                id: 31,
                name: 'almonds',
                protein: 21,
                fats: 49,
                carbs: 0,
                calories: 579,
                notes: 'rich in vetamin E and magnisium'
            },
            {
                id: 32,
                name: 'roasted peanuts',
                protein: 26,
                fats: 49,
                calories: 567,
                carbs: 0,
                notes: 'heigh calories but healthy'
            },
            {
                id: 33,
                name: 'chia seeds',
                protein: 16,
                fats: 31,
                carbs: 0,
                calories: 486,
                notes: 'high in omega-3 and fibers'
            },
            {
                id: 34,
                name: 'pumpkin seeds',
                protein: 19,
                fats: 49,
                carbs: 0,
                calories: 559,
                notes: 'source of magnesium and zink'
            },
            {
                id: 35,
                name: 'cashews',
                protein: 18,
                fats: 44,
                carbs: 0,
                calories: 553,
                notes: 'contains iron and zinc'
            },
            {
                id: 36,
                name: 'flaxseeds',
                protein: 18,
                fats: 42,
                carbs: 0,
                calories: 534,
                notes: 'support digestion and heart health'
            },
            {
                id: 37,
                name: 'walnuts',
                protein: 15,
                fats: 65,
                carbs: 0,
                calories: 654,
                notes: 'high in omega-3 but fatty'
            },
            {
                id: 38,
                name: 'sunFlowers seeds',
                protein: 21,
                fats: 51,
                carbs: 0,
                calories: 584,
                notes: 'rich in vitamin E and selenium'
            },
         ],
         image: '1'
      },
      {
         name : 'plant-based protein alternatives' ,
         sourceCategory : "protein" ,
         food: [
            {
                id: 39,
                name: 'firm tofu',
                protein: 10,
                fats: 2,
                calories: 76,
                carbs: 0,
                notes: 'calcium source'
            },
            {
                id: 40,
                name: 'seitan(wheat gluten)',
                protein: 25,
                fats: 4,
                carbs: 0,
                calories: 120,
                notes: 'high protein but incomplete'
            },
            {
                id: 41,
                name: 'pea protein powder',
                protein: 80,
                fats: 5,
                carbs: 0,
                calories: 400,
                notes: 'gluten free'
            },
            {
                id: 42,
                name: 'brown rice protein',
                protein: 25,
                fats: 6,
                carbs: 0,
                calories: 370,
                notes: 'good for soy allergies'
            },
         ],
         image: '1'
      },
       
   
   //  carbs
   // fats
   // fibers
   
]

//common questions
export const questionsList = {
    'exercises': [
        {
            question: 'Lorem exersices ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
    ],
    'traning plans': [
        {
            question: 'Lorem traning ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
    ],
    'nutrition': [
        {
            question: 'Lorem nutrition ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
    ],
    'support and cunsolt': [
        {
            question: 'Lorem support ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem support ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
        {
            question: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe',
            answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas eius impedit deserunt molestiae ipsam ullam ut culpa numquam saepe. Enim explicabo, sed laudantium adipisci omnis nulla in illum eum numquam.'
        },
    ],

}
//users
export const users = [
    {
        id: 1,
        name: 'lionel messi',
        image: costumersImage.costumer1,
        email: 'lionelMessi@gmail.com',
        age: 29,
        gender: 'mail',
        height: 170,
        weight: 82,
        level: 'mediulate',
        'body needs of macrons': {
            calories: 2300,
            protein: 180,
            carbs: 220,
            fats: 50,
            water: 8
        },
        'body weight statistic': [
            { date: '01-01-2024', weight: 85, bodyFat: 22, muscleMass: 65 },
            { date: '01-02-2024', weight: 86, bodyFat: 20, muscleMass: 66 },
            { date: '01-03-2024', weight: 84, bodyFat: 18, muscleMass: 67 },
            { date: '01-04-2024', weight: 83, bodyFat: 16, muscleMass: 68 },
            { date: '01-05-2024', weight: 90, bodyFat: 22, muscleMass: 65 },
            { date: '01-01-2025', weight: 85, bodyFat: 22, muscleMass: 65 },
            { date: '01-02-2025', weight: 88, bodyFat: 20, muscleMass: 66 },
            { date: '01-03-2025', weight: 79, bodyFat: 18, muscleMass: 67 },
            { date: '01-04-2025', weight: 45, bodyFat: 16, muscleMass: 68 },
            { date: '01-05-2025', weight: 85, bodyFat: 22, muscleMass: 65 },

        ],
        'ExercisesWeights statistic': {
            'bench Press': { current: 110, target: 120, unit: 'kg' },
            'squat': { current: 100, target: 150, unit: 'kg' },
            'deadlift': { current: 120, target: 180, unit: 'kg' },
            'over Head Press': { current: 45, target: 70, unit: 'kg' },
            'pullups': { current: 12, target: 16, unit: 'per' },
            'deeps': { current: 24, target: 30, unit: 'per' },
        },
        'delay meals': {
            breakfast: [
                {
                    id: 1,
                    name: 'eggs',
                    quantity: 3,
                    protein: 18,
                    carbs: 1,
                    fats: 15,
                    calories: 210,
                    unit: 'eggs'
                },
                {
                    id: 1,
                    name: 'eggs',
                    quantity: 3,
                    protein: 18,
                    carbs: 1,
                    fats: 15,
                    calories: 210,
                    unit: 'eggs'
                },

                {
                    id: 1,
                    name: 'whole bread',
                    quantity: 2,
                    protein: 6,
                    carbs: 24,
                    fats: 2,
                    calories: 160,
                    unit: 'bread'
                },
            ],
            lunch: [
                {
                    id: 3,
                    name: 'kitchen chest',
                    quantity: 200,
                    protein: 62,
                    carbs: 0,
                    fats: 6,
                    calories: 330,
                    unit: 'g'
                },
                {
                    id: 4,
                    name: 'brown rice',
                    quantity: 150,
                    protein: 4,
                    carbs: 44,
                    fats: 1,
                    calories: 215,
                    unit: 'bread'
                },
            ],
            dinner: [
                {
                    id: 5,
                    name: 'fish',
                    quantity: 150,
                    protein: 35,
                    carbs: 0,
                    fats: 10,
                    calories: 250,
                    unit: 'g'
                },
            ],
            snacks: [
                {
                    id: 6,
                    name: 'powder protein',
                    quantity: 1,
                    protein: 24,
                    carbs: 8,
                    fats: 3,
                    calories: 160,
                    unit: 'cup'
                },
            ],
        },
        'weekly statics': {
            days: ['Sunday', 'Monday', 'Tuesday', 'wednesday', 'Thursday', 'Friday', 'saturday'],
            dataSets: {
                protein: {
                    cosumed: {
                        data: [100, 175, 175, 160, 170, 162, 177],
                        color: '#4caf50'
                    },
                    target: {
                        data: [180, 180, 180, 180, 180, 180, 180],
                        color: '#4caf50'
                    },
                },
                carbs: {
                    cosumed: {
                        data: [180, 210, 211, 200, 190, 172, 199],
                        color: '#4caf50'
                    },
                    target: {
                        data: [220, 220, 220, 220, 220, 220, 220],
                        color: '#4caf50'
                    },
                },
                fats: {
                    cosumed: {
                        data: [52, 55, 49, 58, 40, 44, 54],
                        color: '#4caf50'
                    },
                    target: {
                        data: [60, 60, 60, 60, 60, 60, 60],
                        color: '#4caf50'
                    },
                },
                calories: {
                    cosumed: {
                        data: [2100, 2200, 2000, 2150, 2250, 2140, 2300],
                        color: '#4caf50'
                    },
                    target: {
                        data: [2300, 2300, 2300, 2300, 2300, 2300, 2300],
                        color: '#4caf50'
                    },
                },
            }
        },
        'weightEvolution': [
            { month: 'JaN', squat: 30, bench: 15, deadLift: 40, pullUps: 6, shoulderPress: 15 },
            { month: 'February', squat: 40, bench: 20, deadLift: 55, pullUps: 8, shoulderPress: 17.5 },
            { month: 'March', squat: 50, bench: 25, deadLift: 65, pullUps: 9, shoulderPress: 20 },
            { month: 'April', squat: 60, bench: 30, deadLift: 70, pullUps: 10, shoulderPress: 25 },
            { month: 'May', squat: 65, bench: 32.5, deadLift: 76, pullUps: 12, shoulderPress: 27.5 },
            { month: 'June', squat: 75, bench: 35, deadLift: 84, pullUps: 13, shoulderPress: 32.5 },
            { month: 'July', squat: 70, bench: 40, deadLift: 80, pullUps: 14, shoulderPress: 30 },
            { month: 'August', squat: 77, bench: 42.5, deadLift: 83, pullUps: 14, shoulderPress: 32.5 },
        ],
        'my exercise plan': {
            days: [
                {
                    day: 'Sunday',
                    'targe muscles': 'chest',
                    'exercises': [
                        { id: 1, exercise: 'exercise1', sets: 3, rep: '6-8', maxWeight: 40, unit: 'kg' },
                        { id: 2, exercise: 'exercise2', sets: 3, rep: '6-8', maxWeight: 43, unit: 'kg' },
                        { id: 3, exercise: 'exercise3', sets: 3, rep: '6-8', maxWeight: 45, unit: 'kg' },
                        { id: 4, exercise: 'exercise4', sets: 3, rep: '6-8', maxWeight: 55, unit: 'kg' },
                        { id: 5, exercise: 'exercise5', sets: 3, rep: '6-8', maxWeight: 85, unit: 'kg' },
                        { id: 6, exercise: 'exercise6', sets: 3, rep: '6-8', maxWeight: 23, unit: 'kg' },
                        { id: 7, exercise: 'exercise7', sets: 3, rep: '6-8', maxWeight: 31, unit: 'kg' },
                    ]
                },
                {
                    day: 'Monday',
                    'targe muscles': 'chest',
                    'exercises': [
                        {id:8, exercise: 'exercise1', sets: 3, rep: '6-8', maxWeight: 40, unit: 'kg' },
                        {id:9, exercise: 'exercise2', sets: 3, rep: '6-8', maxWeight: 43, unit: 'kg' },
                        {id:10, exercise: 'exercise3', sets: 3, rep: '6-8', maxWeight: 45, unit: 'kg' },
                        {id:11, exercise: 'exercise4', sets: 3, rep: '6-8', maxWeight: 55, unit: 'kg' },
                        {id:12, exercise: 'exercise5', sets: 3, rep: '6-8', maxWeight: 85, unit: 'kg' },
                        {id:13, exercise: 'exercise6', sets: 3, rep: '6-8', maxWeight: 23, unit: 'kg' },
                        {id:14, exercise: 'exercise7', sets: 3, rep: '6-8', maxWeight: 31, unit: 'kg' },
                    ]
                },
                {
                    day: 'Tuesday',
                    'targe muscles': '',
                    'exercises': []
                },
                {
                    day: 'Wednesday',
                    'targe muscles': 'legs',
                    'exercises': [
                        { id:15,exercise: 'exercise1', sets: 3, rep: '6-8', maxWeight: 40, unit: 'kg' },
                        { id:16,exercise: 'exercise2', sets: 3, rep: '6-8', maxWeight: 43, unit: 'kg' },
                        { id:17,exercise: 'exercise3', sets: 3, rep: '6-8', maxWeight: 45, unit: 'kg' },
                        { id:18,exercise: 'exercise4', sets: 3, rep: '6-8', maxWeight: 55, unit: 'kg' },
                        { id:19,exercise: 'exercise5', sets: 3, rep: '6-8', maxWeight: 85, unit: 'kg' },
                        { id:20,exercise: 'exercise6', sets: 3, rep: '6-8', maxWeight: 23, unit: 'kg' },
                        { id:21,exercise: 'exercise7', sets: 3, rep: '6-8', maxWeight: 31, unit: 'kg' },

                    ]
                },
                {
                    day: 'Thursday',
                    'targe muscles': 'shoulders',
                    'exercises': [
                        {id:22, exercise: 'exercise1', sets: 3, rep: '6-8', maxWeight: 40, unit: 'kg' },
                        {id:23, exercise: 'exercise2', sets: 3, rep: '8-12', maxWeight: 43, unit: 'kg' },
                        {id:24, exercise: 'exercise3', sets: 3, rep: '12-15', maxWeight: 45, unit: 'kg' },
                        {id:25, exercise: 'exercise4', sets: 3, rep: '8-8', maxWeight: 55, unit: 'kg' },
                        {id:26, exercise: 'exercise5', sets: 3, rep: '6-8', maxWeight: 85, unit: 'kg' },
                        {id:27, exercise: 'exercise6', sets: 3, rep: '6-8', maxWeight: 23, unit: 'kg' },
                        {id:28, exercise: 'exercise7', sets: 3, rep: '6-8', maxWeight: 31, unit: 'kg' },

                    ]
                },
                {
                    day: 'Friday',
                    'targe muscles': 'arms',
                    'exercises': [
                        {id:29, exercise: 'exercise1', sets: 3, rep: '6-8', maxWeight: 40, unit: 'kg' },
                        {id:30, exercise: 'exercise2', sets: 3, rep: '6-8', maxWeight: 43, unit: 'kg' },
                        {id:31, exercise: 'exercise3', sets: 3, rep: '6-8', maxWeight: 45, unit: 'kg' },
                        {id:32, exercise: 'exercise4', sets: 3, rep: '6-8', maxWeight: 55, unit: 'kg' },
                        {id:33, exercise: 'exercise5', sets: 3, rep: '6-8', maxWeight: 85, unit: 'kg' },
                        {id:34, exercise: 'exercise6', sets: 3, rep: '6-8', maxWeight: 23, unit: 'kg' },
                        {id:35, exercise: 'exercise7', sets: 3, rep: '6-8', maxWeight: 31, unit: 'kg' },

                    ]
                },
                {
                    day: 'Saturday',
                    'targe muscles': '',
                    'exercises': []
                },
            ],
            coutchId: 1,
            notes: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, sunt dolore assumenda quam, saepe tempora ipsum facere recusandae libero at veritatis ipsam maxime accusantium ratione maiores quasi omnis, obcaecati autem"
        }
    }
]