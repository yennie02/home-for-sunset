export type Parent = 'mom' | 'dad';

let chosenParent: Parent = 'mom';

export function chooseParent(parent: Parent): void
{
    chosenParent = parent;
}

export function getChosenParent(): Parent
{
    return chosenParent;
}
