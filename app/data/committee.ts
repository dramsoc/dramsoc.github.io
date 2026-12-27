type CommitteeRoleListing = {
    name: string;
    email: string;
};

type CommitteeListing = {
    name: string;
    roles: CommitteeRoleListing[];
    image?: string;
};

export const committeeYearHeader: string = "26-27";

export const committee: CommitteeListing[] = [
    {
        name: "Jocelyn Yue",
        roles: [
            {
                name: "President",
                email: "president@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/jocelyn.jpg",
    },
    {
        name: "Atom Lucenet",
        roles: [
            {
                name: "Vice President",
                email: "vice@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/atom.jpg",
    },
    {
        name: "Caden Wong",
        roles: [
            {
                name: "Treasurer",
                email: "treasurer@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/caden.jpg",
    },
    {
        name: "Jay Etim",
        roles: [
            {
                name: "Honorary Secretary",
                email: "honsec@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/jay.jpg",
    },
    {
        name: "George Robertson",
        roles: [
            {
                name: "Technical Director",
                email: "techdir@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/george.jpg",
    },
    {
        name: "Benet Horan",
        roles: [
            {
                name: "Acting Director",
                email: "acting@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/benet.jpg",
    },
    {
        name: "Issac Hsiung",
        roles: [
            {
                name: "Lighting Director",
                email: "lighting@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/issac.jpg",
    },
    {
        name: "Charlie Theobald",
        roles: [
            {
                name: "Sound Director",
                email: "sound@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/charlie.jpg",
    },
    {
        name: "Alex Vasilev",
        roles: [
            {
                name: "Set & Props Director",
                email: "spc@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/alex.jpg",
    },
    {
        name: "Anya Chaudhary",
        roles: [
            {
                name: "Costume & Make-up Director",
                email: "costumes@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/anya.jpg",
    },
    {
        name: "Abbas Schwarz",
        roles: [
            {
                name: "Systems Administrator",
                email: "sysadmin@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/abbas.jpg",
    },
    {
        name: "Elana Todd-Miller",
        roles: [
            {
                name: "Social Secretary",
                email: "social@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/elana.jpg",
    },
    {
        name: "Timothy Spawforth",
        roles: [
            {
                name: "Publicity Officer",
                email: "publicity@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/tim.jpg",
    },
    {
        name: "Aaron Simpson",
        roles: [
            {
                name: "Ordinary Committee Member",
                email: "ocm@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/aaron.jpg",
    },
    {
        name: "Mistifer Cat",
        roles: [
            {
                name: "Official Mascot",
                email: "mystifercat@dramsoc.org",
            },
        ],
        image: "/assets/img/committee/mistifer-cat.jpg"
    },
];
