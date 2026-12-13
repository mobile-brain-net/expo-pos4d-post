export type PostLean = 'plumb' | 'east' | 'west';

export type SurveyPost = {
  id: string;
  postName: string;
  plotPlace: string;
  lean: PostLean;
};

export type PostLeanRow = {
  id: string;
  postId: string;
  postName: string;
  plotPlace: string;
  lean: PostLean;
  at: string;
};

export type PostBook = {
  posts: SurveyPost[];
  rows: PostLeanRow[];
};

export function seedSurveyPosts(): SurveyPost[] {
  return [
    {
      id: 'post-gate',
      postName: 'Gate post',
      plotPlace: 'North of the plot',
      lean: 'plumb',
    },
    {
      id: 'post-hedge',
      postName: 'Hedge post',
      plotPlace: 'East fence',
      lean: 'east',
    },
    {
      id: 'post-corner',
      postName: 'Corner post',
      plotPlace: 'South-west corner',
      lean: 'west',
    },
    {
      id: 'post-ditch',
      postName: 'Ditch post',
      plotPlace: 'West drain',
      lean: 'plumb',
    },
  ];
}

export function seedPostBook(): PostBook {
  return {
    posts: seedSurveyPosts(),
    rows: [],
  };
}

export function leanWords(lean: PostLean): string {
  if (lean === 'east') {
    return 'Leaning east';
  }
  if (lean === 'west') {
    return 'Leaning west';
  }
  return 'Plumb';
}
