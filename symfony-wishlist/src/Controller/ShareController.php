<?php

namespace App\Controller;

use App\Repository\WishlistRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ShareController extends AbstractController
{
    #[Route('/share/{token}', name: 'share_wishlist', methods: ['GET'])]
    public function show(string $token, WishlistRepository $repo): JsonResponse
    {
        $wishlist = $repo->findOneBy(['shareToken' => $token]);

        if (!$wishlist) {
            return $this->json(['error' => 'Liste introuvable'], 404);
        }

        return $this->json($wishlist, 200, [], ['groups' => ['wishlist:read']]);
    }
}