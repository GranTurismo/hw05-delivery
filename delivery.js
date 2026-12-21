//Program calculates cost of delivery based on membership and distance

//RULES
/*
* Free delivery if total order cost is 50 GEL or more and if user is a member
* If total order cost is more than 50 GEL and user is not a member -> 0.3 GEL per KM
* If order cost is less than 50 GEL and user is member -> 0.3 GEL per KM
* If order cost is less than 50 GEL and user is not a member -> 3 GEL + 0.8 GEL per KM
*/

//Data
const distance = 13; //KM
const isMember = true;
const orderTotal = 35; //GEL
let deliveryCost = 0; //0 GEL = free delivery by default
let totalCostToPay;

//Calculation

if (orderTotal < 50 && !isMember) // If order is less than 50 GEL and user is not a member
    deliveryCost = 3 + (0.8 * distance);
else if (orderTotal < 50 && isMember) // If order is less than 50 GEL and user is a member
    deliveryCost = 0.3 * distance;
else // If order is 50 GEL or more
    deliveryCost = isMember ? 0 : 0.3 * distance; //Ternary check: If user is a member, delivery is free, otherwise it's 0.3 GEL per KM

//Decision
totalCostToPay = orderTotal + deliveryCost;

//Result
console.log(`
    INPUT DATA:
    Distance: ${distance} KM
    Is member: ${isMember}
    Order total: ${orderTotal} GEL
    Formula: ${orderTotal}(Order Total) + ${deliveryCost}(Delivery Cost)
    `)

console.log(`Total cost for your order will be ${totalCostToPay} GEL (including ${deliveryCost} GEL delivery fee) as you are${isMember ? "" : " not"} a member.`);

//I HAD NO ERROS THIS TIME, WHATSOEVER!!! EZ