import { useRouter } from 'next/router';

export const useParams = () => {
  const router = useRouter();

  return {
    isReady: router.isReady,
    param: (
      key: 'blogId' | 'projectId' | 'tagId' | 'authorId' | 'passId' | 'userId'
    ) => {
      if (!router.isReady) {
        return '';
      }

      const value = router.query[key];

      if (typeof value !== 'string') {
        return '';
      }

      return value;
    },
  };
};
