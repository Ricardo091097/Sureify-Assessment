export type Category = 'size' | 'creamer';
export type Option = 'small' | 'medium' | 'large' | 'none' | 'dairy' | 'non-dairy';
export type Price = number;
const PRICES: Readonly<Record<Option, Price>> = {
    small: 1.00,
    medium: 1.50,
    large: 2.00,
    none: 0.00,
    dairy: 0.25,
    'non-dairy': 0.50,
} as const;
type CoffeeOrder = Readonly<Partial<Record<Category, Option>>>;
export interface Pricer {
    /**
    * Invoked each time the user makes a selection.
    * No need to validate arguments, the caller validates the
    arguments before this function is invoked.
    * @returns the _total_ price of the coffee so far given all the
    selections made
    */
    (category: Category, option: Option): Price
}
/**
* A new pricer is created for each coffee being purchased.
*/
export const createPricer = (): Pricer => {

    let coffeeOrder : CoffeeOrder = {};

    return (category: Category, option: Option): Price => {
        coffeeOrder = {
            ...coffeeOrder,
            [category]: option
        };

        return Object.values(coffeeOrder).reduce((total, coffeeOption) => total + PRICES[coffeeOption], 0);
    }

}
